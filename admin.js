
const db = window.supabaseClient;

const ADMIN_UID = "9e287780-38b8-46cb-bcc8-582e9e83cc42";
const BUCKET = "project-media";

const loginSection = document.getElementById("loginSection");
const dashboard = document.getElementById("dashboard");
const loginForm = document.getElementById("loginForm");
const projectForm = document.getElementById("projectForm");
const projectList = document.getElementById("projectList");

const loginMessage = document.getElementById("loginMessage");
const formMessage = document.getElementById("formMessage");

const projectId = document.getElementById("projectId");
const title = document.getElementById("title");
const category = document.getElementById("category");
const description = document.getElementById("description");
const media = document.getElementById("media");

function message(element, text) {
    element.textContent = text;
}

function showDashboard() {
    loginSection.hidden = true;
    dashboard.hidden = false;
    loadProjects();
}

function showLogin() {
    loginSection.hidden = false;
    dashboard.hidden = true;
}

async function checkSession() {
    const { data, error } = await db.auth.getSession();

    if (error) {
        message(loginMessage, error.message);
        return;
    }

    const user = data.session?.user;

    if (!user) {
        showLogin();
        return;
    }

    if (user.id !== ADMIN_UID) {
        await db.auth.signOut();
        showLogin();
        message(loginMessage, "Acesso não autorizado.");
        return;
    }

    showDashboard();
}

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    message(loginMessage, "Entrando...");

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const { data, error } = await db.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        message(loginMessage, "Erro: " + error.message);
        return;
    }

    if (data.user.id !== ADMIN_UID) {
        await db.auth.signOut();
        message(loginMessage, "Acesso não autorizado.");
        return;
    }

    message(loginMessage, "");
    showDashboard();
});

document.getElementById("logoutButton").addEventListener("click", async () => {
    await db.auth.signOut();
    showLogin();
});

async function loadProjects() {
    projectList.innerHTML = "<p class='muted'>Carregando projetos...</p>";

    const { data, error } = await db
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        projectList.textContent = "Erro ao carregar projetos: " + error.message;
        return;
    }

    projectList.innerHTML = "";

    if (!data.length) {
        projectList.innerHTML = "<p class='muted'>Nenhum projeto cadastrado ainda.</p>";
        return;
    }

    data.forEach((project) => {
        const item = document.createElement("article");
        item.className = "project-item";

        const heading = document.createElement("h3");
        heading.textContent = project.title;

        const categoryText = document.createElement("p");
        categoryText.textContent = project.category || "Sem categoria";

        const descriptionText = document.createElement("p");
        descriptionText.textContent = project.description || "";

        item.append(heading, categoryText, descriptionText);

        if (project.media_url) {
            let mediaElement;

            if (project.media_type === "video") {
                mediaElement = document.createElement("video");
                mediaElement.controls = true;
            } else {
                mediaElement = document.createElement("img");
                mediaElement.alt = project.title;
            }

            mediaElement.src = project.media_url;
            item.prepend(mediaElement);
        }

        const actions = document.createElement("div");
        actions.className = "project-actions";

        const editButton = document.createElement("button");
        editButton.textContent = "Editar";
        editButton.type = "button";
        editButton.addEventListener("click", () => editProject(project));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Excluir";
        deleteButton.type = "button";
        deleteButton.className = "secondary";
        deleteButton.addEventListener("click", () => deleteProject(project));

        actions.append(editButton, deleteButton);
        item.append(actions);
        projectList.append(item);
    });
}

async function uploadMedia(file) {
    if (!file) return null;

    if (!file.type.startsWith("image/") && !file.type.startsWith("video/")) {
        throw new Error("Escolha uma imagem ou um vídeo válido.");
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = crypto.randomUUID() + "-" + safeName;

    const { error } = await db.storage
        .from(BUCKET)
        .upload(path, file, {
            upsert: false
        });

    if (error) throw error;

    const { data } = db.storage
        .from(BUCKET)
        .getPublicUrl(path);

    return {
        path,
        url: data.publicUrl,
        type: file.type.startsWith("video/") ? "video" : "image"
    };
}

projectForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const saveButton = document.getElementById("saveButton");
    saveButton.disabled = true;

    try {
        message(formMessage, "Salvando projeto...");

        const isEditing = Boolean(projectId.value);

        const values = {
            title: title.value.trim(),
            category: category.value.trim(),
            description: description.value.trim()
        };

        if (!values.title) {
            throw new Error("Informe o nome do projeto.");
        }

        const selectedFile = media.files[0];
        let uploaded = null;

        if (selectedFile) {
            uploaded = await uploadMedia(selectedFile);
        }

        if (isEditing) {
            const { data: oldProject, error: readError } = await db
                .from("projects")
                .select("*")
                .eq("id", projectId.value)
                .single();

            if (readError) throw readError;

            if (uploaded) {
                values.media_url = uploaded.url;
                values.media_type = uploaded.type;
                values.storage_path = uploaded.path;
            }

            const { error } = await db
                .from("projects")
                .update(values)
                .eq("id", projectId.value);

            if (error) {
                if (uploaded) {
                    await db.storage.from(BUCKET).remove([uploaded.path]);
                }
                throw error;
            }

            if (uploaded && oldProject.storage_path) {
                await db.storage
                    .from(BUCKET)
                    .remove([oldProject.storage_path]);
            }

            message(formMessage, "Projeto atualizado!");
        } else {
            if (uploaded) {
                values.media_url = uploaded.url;
                values.media_type = uploaded.type;
                values.storage_path = uploaded.path;
            }

            const { error } = await db
                .from("projects")
                .insert([values]);

            if (error) {
                if (uploaded) {
                    await db.storage.from(BUCKET).remove([uploaded.path]);
                }
                throw error;
            }

            message(formMessage, "Projeto adicionado!");
        }

        resetForm();
        await loadProjects();

    } catch (error) {
        message(formMessage, "Erro: " + error.message);
    } finally {
        saveButton.disabled = false;
    }
});

function editProject(project) {
    projectId.value = project.id;
    title.value = project.title || "";
    category.value = project.category || "";
    description.value = project.description || "";
    media.value = "";

    document.getElementById("saveButton").textContent = "Salvar alterações";
    document.getElementById("cancelEdit").hidden = false;

    message(formMessage, "Editando: " + project.title);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

async function deleteProject(project) {
    if (!confirm("Deseja excluir o projeto " + project.title + "?")) {
        return;
    }

    const { error } = await db
        .from("projects")
        .delete()
        .eq("id", project.id);

    if (error) {
        alert("Erro ao excluir: " + error.message);
        return;
    }

    if (project.storage_path) {
        const { error: storageError } = await db.storage
            .from(BUCKET)
            .remove([project.storage_path]);

        if (storageError) {
            alert("Projeto excluído, mas não foi possível remover o arquivo: " + storageError.message);
        }
    }

    loadProjects();
}

function resetForm() {
    projectForm.reset();
    projectId.value = "";

    document.getElementById("saveButton").textContent = "Adicionar projeto";
    document.getElementById("cancelEdit").hidden = true;
}

document.getElementById("cancelEdit").addEventListener("click", resetForm);

checkSession();
