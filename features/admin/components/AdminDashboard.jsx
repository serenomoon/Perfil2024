"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { invalidateWorksCache } from "../../works/services/worksService";

function getTodayDateInput() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function toDateInputValue(isoDate) {
  if (!isoDate) {
    return getTodayDateInput();
  }

  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return getTodayDateInput();
  }

  return parsed.toISOString().slice(0, 10);
}

function formatDisplayDate(isoDate) {
  if (!isoDate) {
    return "Sin fecha";
  }

  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return "Sin fecha";
  }

  return parsed.toLocaleDateString("es-ES", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function createEmptyFormState() {
  return {
    titleesp: "",
    titleeng: "",
    messageesp: "",
    messageeng: "",
    uploadimg: "",
    gitlink: "",
    date: getTodayDateInput(),
    technologies: "",
  };
}

function workToFormState(work) {
  return {
    titleesp: work.titleesp ?? "",
    titleeng: work.titleeng ?? "",
    messageesp: work.messageesp ?? "",
    messageeng: work.messageeng ?? "",
    uploadimg: work.uploadimg ?? "",
    gitlink: work.gitlink ?? "",
    date: toDateInputValue(work.date),
    technologies: Array.isArray(work.technologies)
      ? work.technologies.join(", ")
      : "",
  };
}

const INPUT_CLASS =
  "w-full rounded-xl border border-forest/20 bg-white/90 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20 transition";

const LABEL_CLASS = "block text-xs font-semibold uppercase tracking-wide text-forest mb-1.5";

export function AdminDashboard() {
  const [authStatus, setAuthStatus] = useState("checking");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [works, setWorks] = useState([]);
  const [isLoadingWorks, setIsLoadingWorks] = useState(false);
  const [listError, setListError] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [formState, setFormState] = useState(createEmptyFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [formFeedback, setFormFeedback] = useState(null);

  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [draggedId, setDraggedId] = useState(null);
  const [dragOverId, setDragOverId] = useState(null);
  const [isSavingOrder, setIsSavingOrder] = useState(false);
  const [orderSavedNotice, setOrderSavedNotice] = useState(false);

  const formCardRef = useRef(null);
  const fileInputRef = useRef(null);

  const loadWorks = useCallback(async () => {
    setIsLoadingWorks(true);
    setListError("");

    try {
      const response = await fetch("/api/admin/works", {
        method: "GET",
        cache: "no-store",
      });

      if (response.status === 401) {
        setAuthStatus("unauthenticated");
        return;
      }

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || "No se pudieron cargar los trabajos.");
      }

      setWorks(Array.isArray(data.works) ? data.works : []);
    } catch (error) {
      setListError(error.message || "Error al cargar los trabajos.");
    } finally {
      setIsLoadingWorks(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function checkSession() {
      try {
        const response = await fetch("/api/admin/auth", {
          method: "GET",
          cache: "no-store",
        });
        const data = await response.json();

        if (!active) return;

        if (response.ok && data?.authenticated) {
          setAuthStatus("authenticated");
        } else {
          setAuthStatus("unauthenticated");
        }
      } catch {
        if (active) {
          setAuthStatus("unauthenticated");
        }
      }
    }

    checkSession();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (authStatus === "authenticated") {
      loadWorks();
    }
  }, [authStatus, loadWorks]);

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoginError("");
    setIsLoggingIn(true);

    try {
      const response = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();
      if (!response.ok) {
        setLoginError(data?.error || "No se pudo iniciar sesión.");
        return;
      }

      setPassword("");
      setAuthStatus("authenticated");
    } catch {
      setLoginError("Error de conexión al intentar iniciar sesión.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
    } finally {
      setAuthStatus("unauthenticated");
      setWorks([]);
      setEditingId(null);
      setFormState(createEmptyFormState());
      setFormFeedback(null);
      setConfirmDeleteId(null);
    }
  };

  const handleFieldChange = (field) => (event) => {
    const value = event.target.value;
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const handleStartNew = () => {
    setEditingId(null);
    setFormState(createEmptyFormState());
    setFormFeedback(null);
    formCardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleEditWork = (work) => {
    setEditingId(work.id);
    setFormState(workToFormState(work));
    setFormFeedback(null);
    setConfirmDeleteId(null);
    formCardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormState(createEmptyFormState());
    setFormFeedback(null);
  };

  const handleImageFileChange = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) {
      return;
    }

    setIsUploading(true);
    setFormFeedback(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      if (response.status === 401) {
        setAuthStatus("unauthenticated");
        return;
      }

      const data = await response.json();
      if (!response.ok || !data?.url) {
        throw new Error(data?.error || "No se pudo subir la imagen.");
      }

      setFormState((prev) => ({ ...prev, uploadimg: data.url }));
      setFormFeedback({
        type: "success",
        message: "Imagen subida correctamente a Cloudinary.",
      });
    } catch (error) {
      setFormFeedback({
        type: "error",
        message: error.message || "Error al subir la imagen.",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFormFeedback(null);

    const payload = {
      titleesp: formState.titleesp,
      titleeng: formState.titleeng,
      messageesp: formState.messageesp,
      messageeng: formState.messageeng,
      uploadimg: formState.uploadimg,
      gitlink: formState.gitlink,
      date: formState.date,
      technologies: formState.technologies,
    };

    const isEditing = Boolean(editingId);
    const endpoint = isEditing
      ? `/api/admin/works/${encodeURIComponent(editingId)}`
      : "/api/admin/works";

    try {
      const response = await fetch(endpoint, {
        method: isEditing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.status === 401) {
        setAuthStatus("unauthenticated");
        return;
      }

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || "No se pudo guardar el trabajo.");
      }

      invalidateWorksCache();
      await loadWorks();

      setEditingId(null);
      setFormState(createEmptyFormState());
      setFormFeedback({
        type: "success",
        message: isEditing
          ? "Trabajo actualizado correctamente."
          : "Trabajo creado correctamente.",
      });
    } catch (error) {
      setFormFeedback({
        type: "error",
        message: error.message || "Error al guardar el trabajo.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDragStart = (id) => (event) => {
    setDraggedId(id);
    setDragOverId(null);
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", id);
  };

  const handleDragOver = (targetId) => (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    if (targetId !== dragOverId) {
      setDragOverId(targetId);
    }
  };

  const handleDragEnd = () => {
    setDraggedId(null);
    setDragOverId(null);
  };

  const handleDrop = (targetId) => async (event) => {
    event.preventDefault();
    const sourceId = draggedId || event.dataTransfer.getData("text/plain");
    setDraggedId(null);
    setDragOverId(null);

    if (!sourceId || sourceId === targetId) return;

    const fromIndex = works.findIndex((item) => item.id === sourceId);
    const toIndex = works.findIndex((item) => item.id === targetId);
    if (fromIndex === -1 || toIndex === -1 || fromIndex === toIndex) return;

    const previousWorks = works;
    const reordered = [...works];
    const [moved] = reordered.splice(fromIndex, 1);
    reordered.splice(toIndex, 0, moved);

    setWorks(reordered);
    setListError("");
    setIsSavingOrder(true);
    setOrderSavedNotice(false);

    try {
      const response = await fetch("/api/admin/works/reorder", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderedIds: reordered.map((item) => item.id),
        }),
      });

      if (response.status === 401) {
        setAuthStatus("unauthenticated");
        return;
      }

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data?.error || "No se pudo guardar el nuevo orden.");
      }

      invalidateWorksCache();
      setOrderSavedNotice(true);
      window.setTimeout(() => setOrderSavedNotice(false), 2200);
    } catch (error) {
      setWorks(previousWorks);
      setListError(error.message || "Error al guardar el orden.");
    } finally {
      setIsSavingOrder(false);
    }
  };

  const handleConfirmDelete = async (id) => {
    setDeletingId(id);
    setListError("");

    try {
      const response = await fetch(
        `/api/admin/works/${encodeURIComponent(id)}`,
        {
          method: "DELETE",
        }
      );

      if (response.status === 401) {
        setAuthStatus("unauthenticated");
        return;
      }

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || "No se pudo eliminar el trabajo.");
      }

      invalidateWorksCache();
      setWorks((prev) => prev.filter((item) => item.id !== id));
      setConfirmDeleteId(null);

      if (editingId === id) {
        setEditingId(null);
        setFormState(createEmptyFormState());
      }
    } catch (error) {
      setListError(error.message || "Error al eliminar el trabajo.");
    } finally {
      setDeletingId(null);
    }
  };

  if (authStatus === "checking") {
    return (
      <section className="pt-24 pb-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="max-w-md mx-auto rounded-2xl border border-forest/15 bg-parchment/95 p-8 shadow-ghibli text-center">
          <p className="text-sm font-medium text-ink-muted">
            Verificando sesión...
          </p>
        </div>
      </section>
    );
  }

  if (authStatus === "unauthenticated") {
    return (
      <section className="pt-24 pb-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="max-w-md mx-auto rounded-3xl border border-forest/15 bg-parchment/95 p-8 shadow-ghibli">
          <div className="mb-6 text-center">
            <span className="inline-block rounded-full bg-mostaza/35 px-3 py-1 text-xs font-semibold text-forest mb-3">
              Acceso privado
            </span>
            <h1 className="font-merriweather text-2xl font-bold text-forest">
              Panel de Administración
            </h1>
            <p className="mt-1.5 text-sm text-ink-muted">
              Ingresa tu contraseña para gestionar los trabajos del portafolio.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-password" className={LABEL_CLASS}>
                Contraseña
              </label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                autoComplete="current-password"
                placeholder="••••••••"
                className={INPUT_CLASS}
              />
            </div>

            {loginError && (
              <p
                role="alert"
                className="rounded-xl border border-rojito/30 bg-salmon/10 px-3.5 py-2.5 text-sm font-medium text-rojito"
              >
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full rounded-full bg-salmon px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-rojito disabled:opacity-60 transition-colors"
            >
              {isLoggingIn ? "Verificando..." : "Entrar"}
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 rounded-2xl border border-forest/15 bg-parchment/95 px-5 py-4 shadow-ghibli">
        <div className="flex items-center gap-3">
          <h1 className="font-merriweather text-2xl font-bold text-forest">
            Panel de Trabajos
          </h1>
          <span className="rounded-full bg-mostaza/40 px-3 py-0.5 text-xs font-bold text-forest">
            {works.length}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleStartNew}
            className="rounded-full bg-forest px-4 py-2 text-sm font-medium text-parchment hover:bg-forest-dark transition-colors"
          >
            Nuevo trabajo
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full border border-forest/25 bg-cream/80 px-4 py-2 text-sm font-medium text-forest hover:bg-cream transition-colors"
          >
            Cerrar sesión
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Create / Edit Form */}
        <div
          ref={formCardRef}
          className="lg:col-span-5 rounded-3xl border border-forest/15 bg-parchment/95 p-6 shadow-ghibli scroll-mt-24"
        >
          <div className="flex items-center justify-between gap-2 mb-5">
            <div>
              <span
                className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold mb-1 ${
                  editingId
                    ? "bg-mostaza/45 text-forest"
                    : "bg-sage/20 text-forest"
                }`}
              >
                {editingId ? "Modo edición" : "Nuevo registro"}
              </span>
              <h2 className="font-merriweather text-lg font-bold text-forest">
                {editingId ? "Editar trabajo" : "Crear trabajo"}
              </h2>
            </div>

            {editingId && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="text-xs font-semibold text-ink-muted hover:text-forest underline underline-offset-2"
              >
                Cancelar edición
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="work-titleesp" className={LABEL_CLASS}>
                  Título (ES) *
                </label>
                <input
                  id="work-titleesp"
                  type="text"
                  required
                  value={formState.titleesp}
                  onChange={handleFieldChange("titleesp")}
                  placeholder="Ej. Mi Proyecto"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label htmlFor="work-titleeng" className={LABEL_CLASS}>
                  Título (EN)
                </label>
                <input
                  id="work-titleeng"
                  type="text"
                  value={formState.titleeng}
                  onChange={handleFieldChange("titleeng")}
                  placeholder="Optional English title"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <label htmlFor="work-messageesp" className={LABEL_CLASS}>
                Descripción (ES) *
              </label>
              <textarea
                id="work-messageesp"
                rows={4}
                required
                value={formState.messageesp}
                onChange={handleFieldChange("messageesp")}
                placeholder="Describe el proyecto, objetivos y arquitectura..."
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="work-messageeng" className={LABEL_CLASS}>
                Descripción (EN)
              </label>
              <textarea
                id="work-messageeng"
                rows={3}
                value={formState.messageeng}
                onChange={handleFieldChange("messageeng")}
                placeholder="Optional English description..."
                className={INPUT_CLASS}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="work-gitlink" className={LABEL_CLASS}>
                  Link del proyecto
                </label>
                <input
                  id="work-gitlink"
                  type="url"
                  value={formState.gitlink}
                  onChange={handleFieldChange("gitlink")}
                  placeholder="https://github.com/..."
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label htmlFor="work-date" className={LABEL_CLASS}>
                  Fecha
                </label>
                <input
                  id="work-date"
                  type="date"
                  value={formState.date}
                  onChange={handleFieldChange("date")}
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <label htmlFor="work-technologies" className={LABEL_CLASS}>
                Tecnologías (separadas por coma)
              </label>
              <input
                id="work-technologies"
                type="text"
                value={formState.technologies}
                onChange={handleFieldChange("technologies")}
                placeholder="Next.js, Node.js, MongoDB"
                className={INPUT_CLASS}
              />
            </div>

            {/* Image Upload + URL */}
            <div className="rounded-2xl border border-forest/15 bg-cream/60 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="work-uploadimg" className="text-xs font-semibold uppercase tracking-wide text-forest">
                  Imagen *
                </label>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageFileChange}
                  className="hidden"
                />

                <button
                  type="button"
                  disabled={isUploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="rounded-full bg-forest px-3.5 py-1.5 text-xs font-semibold text-parchment hover:bg-forest-dark disabled:opacity-60 transition-colors"
                >
                  {isUploading
                    ? "Subiendo imagen..."
                    : "Subir imagen a Cloudinary"}
                </button>
              </div>

              <input
                id="work-uploadimg"
                type="url"
                required
                value={formState.uploadimg}
                onChange={handleFieldChange("uploadimg")}
                placeholder="https://res.cloudinary.com/..."
                className={INPUT_CLASS}
              />

              {formState.uploadimg && (
                <div className="overflow-hidden rounded-xl border border-forest/15 bg-white">
                  <img
                    src={formState.uploadimg}
                    alt="Vista previa del trabajo"
                    className="h-40 w-full object-cover"
                  />
                </div>
              )}
            </div>

            {formFeedback && (
              <div
                role={formFeedback.type === "error" ? "alert" : "status"}
                className={`rounded-xl border px-3.5 py-2.5 text-sm font-medium ${
                  formFeedback.type === "error"
                    ? "border-rojito/30 bg-salmon/10 text-rojito"
                    : "border-sage/40 bg-sage/15 text-forest"
                }`}
              >
                {formFeedback.message}
              </div>
            )}

            <div className="flex items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={isSubmitting || isUploading}
                className="flex-1 rounded-full bg-salmon px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-rojito disabled:opacity-60 transition-colors"
              >
                {isSubmitting
                  ? "Guardando..."
                  : editingId
                    ? "Guardar cambios"
                    : "Crear trabajo"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="rounded-full border border-forest/20 bg-cream px-4 py-2.5 text-sm font-medium text-forest hover:bg-cream/70 transition-colors"
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Works List */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <p className="text-xs font-medium text-ink-muted">
              Arrastrá las tarjetas para cambiar el orden en el carrete.
            </p>
            {isSavingOrder && (
              <span className="text-xs font-semibold text-forest animate-pulse">
                Guardando orden...
              </span>
            )}
            {orderSavedNotice && !isSavingOrder && (
              <span className="rounded-full bg-mostaza/40 px-3 py-0.5 text-xs font-semibold text-forest">
                Orden guardado
              </span>
            )}
          </div>

          {listError && (
            <div
              role="alert"
              className="rounded-2xl border border-rojito/30 bg-salmon/10 px-4 py-3 text-sm font-medium text-rojito"
            >
              {listError}
            </div>
          )}

          {isLoadingWorks ? (
            <div className="space-y-3">
              {[0, 1, 2].map((index) => (
                <div
                  key={index}
                  className="h-28 rounded-2xl border border-forest/10 bg-parchment/80 animate-pulse"
                />
              ))}
            </div>
          ) : works.length === 0 ? (
            <div className="rounded-3xl border border-forest/15 bg-parchment/95 p-10 text-center shadow-ghibli">
              <p className="font-merriweather text-base font-semibold text-forest">
                Todavía no hay trabajos cargados.
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                Usa el formulario para publicar el primero.
              </p>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {works.map((work, index) => {
                const isEditingCurrent = editingId === work.id;
                const isConfirmingDelete = confirmDeleteId === work.id;
                const isDeletingCurrent = deletingId === work.id;
                const isBeingDragged = draggedId === work.id;
                const isDropTarget =
                  dragOverId === work.id && draggedId && draggedId !== work.id;

                return (
                  <li
                    key={work.id}
                    draggable={!isSavingOrder}
                    onDragStart={handleDragStart(work.id)}
                    onDragOver={handleDragOver(work.id)}
                    onDrop={handleDrop(work.id)}
                    onDragEnd={handleDragEnd}
                    className={`rounded-2xl border bg-parchment/95 p-4 shadow-ghibli transition-all cursor-grab active:cursor-grabbing ${
                      isBeingDragged
                        ? "opacity-45 scale-[0.99] border-forest/30"
                        : isDropTarget
                          ? "border-salmon ring-2 ring-salmon/45 bg-cream/80 -translate-y-0.5"
                          : isEditingCurrent
                            ? "border-salmon ring-2 ring-salmon/20"
                            : "border-forest/15 hover:border-forest/30"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="hidden sm:flex flex-col items-center justify-center gap-1 pr-1 text-forest/40 select-none">
                        <span
                          aria-hidden="true"
                          className="text-base leading-none tracking-tighter"
                          title="Arrastrar para reordenar"
                        >
                          ⋮⋮
                        </span>
                        <span className="font-mono text-[10px] font-semibold text-forest/60">
                          #{index + 1}
                        </span>
                      </div>

                      <div className="h-28 sm:h-24 sm:w-36 shrink-0 overflow-hidden rounded-xl border border-forest/10 bg-cream">
                        {work.uploadimg ? (
                          <img
                            src={work.uploadimg}
                            alt={work.titleesp || "Trabajo"}
                            draggable={false}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-xs text-ink-muted">
                            Sin imagen
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <h3 className="font-merriweather text-base font-bold text-forest truncate">
                            {work.titleesp}
                          </h3>
                          <span className="text-xs font-medium text-ink-muted shrink-0">
                            {formatDisplayDate(work.date)}
                          </span>
                        </div>

                        {work.messageesp && (
                          <p className="mt-1 text-xs text-ink-muted line-clamp-2">
                            {work.messageesp}
                          </p>
                        )}

                        {Array.isArray(work.technologies) &&
                          work.technologies.length > 0 && (
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {work.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-full bg-mostaza/30 px-2.5 py-0.5 text-[11px] font-semibold text-forest"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          )}

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleEditWork(work)}
                            className="rounded-full border border-forest/25 bg-cream px-3.5 py-1 text-xs font-semibold text-forest hover:bg-mostaza/30 transition-colors"
                          >
                            Editar
                          </button>

                          {!isConfirmingDelete ? (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(work.id)}
                              className="rounded-full border border-rojito/30 bg-salmon/10 px-3.5 py-1 text-xs font-semibold text-rojito hover:bg-salmon/20 transition-colors"
                            >
                              Eliminar
                            </button>
                          ) : (
                            <div className="inline-flex items-center gap-1.5 rounded-full border border-rojito/30 bg-salmon/10 px-2.5 py-1">
                              <span className="text-xs font-semibold text-rojito">
                                ¿Seguro?
                              </span>
                              <button
                                type="button"
                                disabled={isDeletingCurrent}
                                onClick={() => handleConfirmDelete(work.id)}
                                className="rounded-full bg-rojito px-2.5 py-0.5 text-xs font-semibold text-white hover:bg-salmon disabled:opacity-60 transition-colors"
                              >
                                {isDeletingCurrent
                                  ? "Eliminando..."
                                  : "Confirmar"}
                              </button>
                              <button
                                type="button"
                                disabled={isDeletingCurrent}
                                onClick={() => setConfirmDeleteId(null)}
                                className="rounded-full bg-white/80 px-2.5 py-0.5 text-xs font-medium text-forest hover:bg-white transition-colors"
                              >
                                Cancelar
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
