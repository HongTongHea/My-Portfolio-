import React, { useState, useRef, useEffect } from "react";
import { Code2, Palette, X, Upload, ImagePlus, Trash2, ArrowUpRight } from "lucide-react";
import { MdDesignServices } from "react-icons/md";
import { FaExternalLinkAlt } from "react-icons/fa";
import Image1 from "../assets/image/image.png";
import Image2 from "../assets/image/image 2.png";
import Image3 from "../assets/image/imge3.png";

// ─────────────────────────────────────────────────────────────────────────────
// Cloudinary — image file storage
// ─────────────────────────────────────────────────────────────────────────────
const CLOUDINARY_CLOUD_NAME = "dduugsjbq";
const CLOUDINARY_UPLOAD_PRESET = "my-poster-portfolio";
const CLOUDINARY_UPLOAD_URL = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;

// ─────────────────────────────────────────────────────────────────────────────
// JSONBin — shared metadata storage (works on ALL devices / browsers)
// 1. Sign up free at jsonbin.io
// 2. Create a Bin with content: []
// 3. Paste your Bin ID and API Key below
// ─────────────────────────────────────────────────────────────────────────────
const JSONBIN_BIN_ID = "69d873f4aaba882197e1d21b";   // e.g. "6643f2e4acd3cb34a85b5e1f"
const JSONBIN_API_KEY = "$2a$10$TbTYC3O1xvdOXjR9aT8TLO08wrnEKSvqFnhc1.G8Orm689eQzvSoS";  // e.g. "$2a$10$abc123..."
const JSONBIN_URL = `https://api.jsonbin.io/v3/b/${JSONBIN_BIN_ID}`;
// ─────────────────────────────────────────────────────────────────────────────

const webProjects = [
  {
    id: 1,
    title: "TOUR & TRAVEl",
    description: "A travel agency website showcasing various tours and travel packages.",
    image: Image1,
    viewUrl: "https://tour-travel-kohl.vercel.app/",
  },
  {
    id: 2,
    title: "CAR DEALER WEBSITE",
    description: "A car dealer website featuring a wide range of vehicles for sale.",
    image: Image2,
    viewUrl: "https://car-dealer-website-ten.vercel.app/",
  },
  {
    id: 3,
    title: "TUTORIAL WEBSITE",
    description: "A comprehensive tutorial website offering courses on various subjects.",
    image: Image3,
    viewUrl: "https://website-tutor-rho.vercel.app/",
  },
];

const services = [
  {
    icon: <Code2 className="text-white" size={22} />,
    color: "from-indigo-500 to-indigo-600",
    title: "Web Development",
    desc: "Creating responsive, performant websites and applications using modern technologies and best practices.",
  },
  {
    icon: <Palette className="text-white" size={22} />,
    color: "from-fuchsia-500 to-purple-600",
    title: "Graphic Designer",
    desc: "Designing memorable brand identities, user interfaces, and visual experiences that connect with your audience.",
  },
  {
    icon: <MdDesignServices className="text-white" size={22} />,
    color: "from-purple-500 to-violet-600",
    title: "UX/UI Design",
    desc: "Crafting user-centered designs that enhance usability and improve the overall user experience across digital platforms.",
  },
];

// ── JSONBin helpers ───────────────────────────────────────────────────────────
const jsonbinHeaders = {
  "Content-Type": "application/json",
  "X-Master-Key": JSONBIN_API_KEY,
  "X-Bin-Versioning": "false",   // always overwrite, don't create versions
};

async function fetchPosters() {
  const res = await fetch(JSONBIN_URL + "/latest", { headers: jsonbinHeaders });
  const data = await res.json();
  return Array.isArray(data.record) ? data.record : [];
}

async function persistPosters(posters) {
  await fetch(JSONBIN_URL, {
    method: "PUT",
    headers: jsonbinHeaders,
    body: JSON.stringify(posters),
  });
}
// ─────────────────────────────────────────────────────────────────────────────

export function Projects({ darkMode }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [uploadedPosters, setUploadedPosters] = useState([]);
  const [loadingPosters, setLoadingPosters] = useState(true);

  // Upload modal
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [formName, setFormName] = useState("");
  const [formCategory, setFormCategory] = useState("");
  const [formImageFile, setFormImageFile] = useState(null);
  const [formImagePreview, setFormImagePreview] = useState(null);
  const [formError, setFormError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Confirm delete dialog
  const [confirmDialog, setConfirmDialog] = useState({ open: false, id: null, title: "" });

  const formFileRef = useRef(null);

  // ── Load posters from JSONBin on mount (works on every device) ──
  useEffect(() => {
    fetchPosters()
      .then(setUploadedPosters)
      .catch((err) => console.error("Failed to load posters:", err))
      .finally(() => setLoadingPosters(false));
  }, []);

  const openModal = (project) => setSelectedImage(project);
  const closeModal = () => setSelectedImage(null);

  const openUploadModal = () => {
    setFormName("");
    setFormCategory("");
    setFormImageFile(null);
    setFormImagePreview(null);
    setFormError("");
    setUploadProgress(0);
    setShowUploadModal(true);
  };

  const closeUploadModal = () => {
    if (uploading) return;
    setShowUploadModal(false);
  };

  const handleFormImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setFormImageFile(file);
    setFormError("");
    const reader = new FileReader();
    reader.onload = (ev) => setFormImagePreview(ev.target.result);
    reader.readAsDataURL(file);
    if (!formName) setFormName(file.name.replace(/\.[^/.]+$/, ""));
  };

  // ── 1) Upload image to Cloudinary → 2) Save metadata to JSONBin ──
  const handleFormSubmit = async () => {
    if (!formImageFile) { setFormError("Please select an image."); return; }
    if (!formName.trim()) { setFormError("Please enter a poster name."); return; }

    setUploading(true);
    setFormError("");
    setUploadProgress(0);

    try {
      // Step 1: Upload image to Cloudinary
      const fd = new FormData();
      fd.append("file", formImageFile);
      fd.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
      fd.append("folder", "portfolio_posters");

      const imageUrl = await new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("POST", CLOUDINARY_UPLOAD_URL);
        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) setUploadProgress(Math.round((e.loaded / e.total) * 100));
        };
        xhr.onload = () => {
          if (xhr.status === 200) resolve(JSON.parse(xhr.responseText).secure_url);
          else reject(new Error("Cloudinary upload failed. Check your cloud name and upload preset."));
        };
        xhr.onerror = () => reject(new Error("Network error during upload."));
        xhr.send(fd);
      });

      // Step 2: Save metadata to JSONBin (shared across all devices)
      const newPoster = {
        id: Date.now().toString(),
        title: formName.trim(),
        category: formCategory.trim() || "Uploaded Artwork",
        image_url: imageUrl,
        created_at: new Date().toISOString(),
      };

      const updated = [newPoster, ...uploadedPosters];
      await persistPosters(updated);
      setUploadedPosters(updated);
      setShowUploadModal(false);

    } catch (err) {
      console.error(err);
      setFormError(err.message || "Upload failed. Please try again.");
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  // ── Open confirm dialog ──
  const removeUploadedPoster = (e, id, title) => {
    e.stopPropagation();
    setConfirmDialog({ open: true, id, title });
  };

  // ── Delete from JSONBin ──
  const confirmRemove = async () => {
    const updated = uploadedPosters.filter((p) => p.id !== confirmDialog.id);
    try {
      await persistPosters(updated);
      setUploadedPosters(updated);
    } catch (err) {
      console.error("Delete failed:", err);
    }
    setConfirmDialog({ open: false, id: null, title: "" });
  };

  const cancelRemove = () => setConfirmDialog({ open: false, id: null, title: "" });

  return (
    <section id="projects" className="pt-8 pb-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Featured Projects ── */}
        <div className="mb-10 text-center md:text-left">
          <p className={`text-xs font-semibold tracking-[0.2em] uppercase mb-2 ${darkMode ? "text-indigo-400" : "text-indigo-600"}`}>
            What I do
          </p>
          <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${darkMode ? "text-white" : "text-gray-900"}`}>
            Featured Services
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mb-20">
          {services.map(({ icon, color, title, desc }) => (
            <div
              key={title}
              className={`group p-7 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${darkMode
                ? "bg-gray-800/60 border-white/5 hover:border-white/10 hover:shadow-xl hover:shadow-black/30"
                : "bg-white border-gray-100 hover:border-gray-200 hover:shadow-xl hover:shadow-gray-200/60"
                }`}
            >
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-5 shadow-lg shadow-indigo-900/10`}>
                {icon}
              </div>
              <h3 className={`text-lg font-bold mb-2.5 ${darkMode ? "text-white" : "text-gray-900"}`}>{title}</h3>
              <p className={`text-sm leading-relaxed ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{desc}</p>
            </div>
          ))}
        </div>

        {/* ── Web Dev Projects ── */}
        <div className="mb-20">
          <div className="mb-8 text-center md:text-left">
            <p className={`text-xs font-semibold tracking-[0.2em] uppercase mb-2 ${darkMode ? "text-indigo-400" : "text-indigo-600"}`}>
              Built &amp; shipped
            </p>
            <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${darkMode ? "text-white" : "text-gray-900"}`}>
              Web Development Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {webProjects.map((project) => (
              <a
                key={project.id}
                href={project.viewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative flex flex-col rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1.5 ${darkMode
                  ? "bg-gray-800/60 border-white/5 hover:border-indigo-500/40 hover:shadow-2xl hover:shadow-black/40"
                  : "bg-white border-gray-100 hover:border-indigo-200 hover:shadow-2xl hover:shadow-gray-300/50"
                  }`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span
                    className={`absolute top-3 right-3 flex items-center justify-center w-9 h-9 rounded-full backdrop-blur-sm transition-all duration-300 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 ${darkMode ? "bg-white/15 text-white" : "bg-white/90 text-gray-900"
                      }`}
                  >
                    <ArrowUpRight size={16} />
                  </span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className={`text-base font-bold tracking-wide mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}>
                    {project.title}
                  </h3>
                  <p className={`text-sm leading-relaxed ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                    {project.description}
                  </p>
                  <span
                    className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${darkMode ? "text-indigo-400" : "text-indigo-600"
                      }`}
                  >
                    <FaExternalLinkAlt size={12} />
                    View demo
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* ── Graphic Design Artwork ── */}
        <div className="mb-16">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-8">
            <div className="text-center md:text-left">
              <p className={`text-xs font-semibold tracking-[0.2em] uppercase mb-2 ${darkMode ? "text-indigo-400" : "text-indigo-600"}`}>
                Design gallery
              </p>
              <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${darkMode ? "text-white" : "text-gray-900"}`}>
                Graphic Design Artwork
              </h2>
            </div>
            <button
              onClick={openUploadModal}
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/25 transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2"
            >
              <Upload size={16} />
              Upload Image
            </button>
          </div>

          {/* Loading state */}
          {loadingPosters ? (
            <div className="flex items-center justify-center py-24">
              <div className="w-9 h-9 border-[3px] border-indigo-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : uploadedPosters.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {uploadedPosters.map((project) => (
                <div
                  key={project.id}
                  className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 cursor-pointer aspect-square ${darkMode
                    ? "bg-gray-800/60 border-white/5 hover:border-white/10 hover:shadow-2xl hover:shadow-black/40"
                    : "bg-white border-gray-100 hover:border-gray-200 hover:shadow-2xl hover:shadow-gray-300/50"
                    }`}
                  onClick={() => openModal(project)}
                >
                  <img
                    src={project.image_url}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-bold text-white truncate">{project.title}</h3>
                      <p className="text-xs text-gray-300 truncate mt-0.5">{project.category}</p>
                    </div>
                  </div>
                  <button
                    onClick={(e) => removeUploadedPoster(e, project.id, project.title)}
                    className="absolute top-3 right-3 z-10 flex items-center justify-center w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm hover:bg-red-600 transition-colors duration-200 opacity-0 group-hover:opacity-100"
                    title="Remove poster"
                  >
                    <X className="text-white" size={14} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div
              onClick={openUploadModal}
              className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed py-24 cursor-pointer transition-colors duration-200
                ${darkMode ? "border-gray-700 hover:border-indigo-500 text-gray-500" : "border-gray-200 hover:border-indigo-400 text-gray-400"}`}
            >
              <ImagePlus size={36} className="mb-3 opacity-60" />
              <p className="font-medium text-sm">No artwork yet — click to upload your first poster</p>
            </div>
          )}
        </div>
      </div>

      {/* ── Upload Modal ── */}
      {showUploadModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={closeUploadModal}
        >
          <div
            className={`relative w-full max-w-md rounded-2xl border shadow-2xl overflow-hidden ${darkMode ? "bg-gray-800 border-white/10" : "bg-white border-gray-100"
              }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`flex items-center justify-between px-6 py-4 border-b ${darkMode ? "border-white/10" : "border-gray-100"}`}>
              <h3 className={`text-base font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>Upload Poster</h3>
              <button
                onClick={closeUploadModal}
                disabled={uploading}
                className={`p-1.5 rounded-full transition-colors disabled:opacity-40 ${darkMode ? "hover:bg-white/10" : "hover:bg-gray-100"
                  }`}
              >
                <X size={18} className={darkMode ? "text-gray-300" : "text-gray-500"} />
              </button>
            </div>

            <div className="px-6 py-5 flex flex-col gap-5">
              <div>
                <label className={`block text-sm font-semibold mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                  Poster Image <span className="text-red-500">*</span>
                </label>
                <div
                  onClick={() => !uploading && formFileRef.current?.click()}
                  className={`relative w-full aspect-square rounded-xl overflow-hidden border-2 border-dashed cursor-pointer flex items-center justify-center transition-colors duration-200
                    ${formImagePreview ? "border-transparent" : darkMode ? "border-gray-700 hover:border-indigo-500 bg-gray-900/40" : "border-gray-200 hover:border-indigo-400 bg-gray-50"}
                    ${uploading ? "cursor-not-allowed" : ""}`}
                >
                  {formImagePreview ? (
                    <>
                      <img src={formImagePreview} alt="Preview" className="w-full h-full object-cover" />
                      {uploading && (
                        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-3 px-8">
                          <div className="w-full bg-white/20 rounded-full h-2">
                            <div
                              className="bg-indigo-400 h-2 rounded-full transition-all duration-200"
                              style={{ width: `${uploadProgress}%` }}
                            />
                          </div>
                          <p className="text-white text-sm font-semibold">Uploading… {uploadProgress}%</p>
                        </div>
                      )}
                      {!uploading && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-200">
                          <p className="text-white text-sm font-semibold">Click to change</p>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="flex flex-col items-center gap-2 p-6 text-center">
                      <div className={`w-11 h-11 rounded-full flex items-center justify-center mb-1 ${darkMode ? "bg-white/5" : "bg-white shadow-sm"}`}>
                        <ImagePlus size={20} className={darkMode ? "text-gray-400" : "text-gray-400"} />
                      </div>
                      <p className={`text-sm font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}>Click to select image</p>
                      <p className={`text-xs ${darkMode ? "text-gray-600" : "text-gray-400"}`}>PNG, JPG, WEBP supported</p>
                    </div>
                  )}
                </div>
                <input ref={formFileRef} type="file" accept="image/*" className="hidden" onChange={handleFormImageChange} disabled={uploading} />
              </div>

              <div>
                <label className={`block text-sm font-semibold mb-1.5 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                  Poster Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => { setFormName(e.target.value); setFormError(""); }}
                  placeholder="Enter poster name"
                  disabled={uploading}
                  className={`w-full px-4 py-2.5 rounded-xl text-sm border outline-none transition-colors duration-200 disabled:opacity-60
                    ${darkMode ? "bg-gray-900/40 border-gray-700 text-white placeholder-gray-500 focus:border-indigo-500" : "bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-indigo-500"}`}
                />
              </div>

              <div>
                <label className={`block text-sm font-semibold mb-1.5 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                  Category / Description
                </label>
                <input
                  type="text"
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  placeholder="e.g. Brand Identity, Poster Design (optional)"
                  disabled={uploading}
                  className={`w-full px-4 py-2.5 rounded-xl text-sm border outline-none transition-colors duration-200 disabled:opacity-60
                    ${darkMode ? "bg-gray-900/40 border-gray-700 text-white placeholder-gray-500 focus:border-indigo-500" : "bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-indigo-500"}`}
                />
              </div>

              {formError && <p className="text-red-500 text-sm font-medium -mt-2">{formError}</p>}
            </div>

            <div className="flex gap-3 px-6 pb-6">
              <button
                onClick={closeUploadModal}
                disabled={uploading}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-colors duration-200 disabled:opacity-50
                  ${darkMode ? "border-gray-700 text-gray-300 hover:bg-white/5" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}
              >
                Cancel
              </button>
              <button
                onClick={handleFormSubmit}
                disabled={uploading}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/25 transition-colors duration-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {uploading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    {uploadProgress}%
                  </>
                ) : "Upload Poster"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── View Modal ── */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={closeModal}
        >
          <div
            className="relative rounded-2xl overflow-hidden shadow-2xl"
            style={{ width: "min(90vw, 90vh)", height: "min(90vw, 90vh)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-sm transition-all"
            >
              <X className="text-white" size={20} />
            </button>
            <img src={selectedImage.image_url} alt={selectedImage.title} className="w-full h-full object-cover" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-5 py-4">
              <h3 className="text-white text-xl font-bold leading-tight">{selectedImage.title}</h3>
              <p className="text-gray-300 text-sm mt-1 line-clamp-2">{selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}

      {/* ── Confirm Delete Dialog ── */}
      {confirmDialog.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={cancelRemove}>
          <div
            className={`w-full max-w-sm rounded-2xl border shadow-2xl overflow-hidden ${darkMode ? "bg-gray-800 border-white/10" : "bg-white border-gray-100"
              }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col items-center px-6 pt-8 pb-5 text-center">
              <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 ${darkMode ? "bg-red-500/15" : "bg-red-50"}`}>
                <Trash2 className="text-red-500" size={24} />
              </div>
              <h3 className={`text-lg font-bold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}>Remove Poster</h3>
              <p className={`text-sm leading-relaxed ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                Are you sure you want to remove{" "}
                <span className={`font-semibold ${darkMode ? "text-white" : "text-gray-800"}`}>
                  "{confirmDialog.title}"
                </span>
                ?<br />This action cannot be undone.
              </p>
            </div>
            <div className={`h-px mx-6 ${darkMode ? "bg-white/10" : "bg-gray-100"}`} />
            <div className="flex gap-3 px-6 py-4">
              <button
                onClick={cancelRemove}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-colors duration-200
                  ${darkMode ? "border-gray-700 text-gray-300 hover:bg-white/5" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}
              >
                Cancel
              </button>
              <button
                onClick={confirmRemove}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/20 transition-colors duration-200 flex items-center justify-center gap-2"
              >
                <Trash2 size={14} />
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}