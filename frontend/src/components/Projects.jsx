import React, { useState, useRef, useEffect } from "react";
import { Code2, Palette, X, Upload, ImagePlus, Trash2, ExternalLink } from "lucide-react";
import { MdDesignServices } from "react-icons/md";
import Image1 from "../assets/image/image.png";
import Image2 from "../assets/image/image 2.png";
import Image3 from "../assets/image/imge3.png";
import ChemSDSImage from "../assets/image/ChemSDS Website.png";
import FootwearImage from "../assets/image/footwear-sales-manage system.png";
import CafePOSImage from "../assets/image/Cafe Pos System.png";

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

const realProjects = [
  {
    id: 1,
    title: "ChemSDS Website",
    description: "A chemical safety training and compliance management website for SDS solutions.",
    image: ChemSDSImage,
    viewUrl: "https://chemsds.com/",
  },
  {
    id: 2,
    title: "Footwear Sales Management",
    description: "A footwear sales and POS management system with live stock tracking and profit insights.",
    image: FootwearImage,
    viewUrl: "https://footwear-sales-manage.vercel.app/",
  },
  {
    id: 3,
    title: "Cafe POS System",
    description: "A café and food POS management system with fast checkout, live stock tracking, and daily data insights.",
    image: CafePOSImage,
    viewUrl: "https://cafe-pos-system-self.vercel.app/",
  },
];

const webProjects = [
  {
    id: 1,
    title: "Tour & Travel",
    description: "A travel agency website showcasing various tours and travel packages.",
    image: Image1,
    viewUrl: "https://tour-travel-kohl.vercel.app/",
  },
  {
    id: 2,
    title: "Car Dealer Website",
    description: "A car dealer website featuring a wide range of vehicles for sale.",
    image: Image2,
    viewUrl: "https://car-dealer-website-ten.vercel.app/",
  },
  {
    id: 3,
    title: "Tutorial Website",
    description: "A comprehensive tutorial website offering courses on various subjects.",
    image: Image3,
    viewUrl: "https://website-tutor-rho.vercel.app/",
  },
];

const services = [
  {
    icon: Code2,
    color: "bg-indigo-600",
    ring: "ring-indigo-600/20",
    title: "Web Development",
    desc: "Creating responsive, performant websites and applications using modern technologies and best practices.",
  },
  {
    icon: Palette,
    color: "bg-purple-600",
    ring: "ring-purple-600/20",
    title: "Graphic Design",
    desc: "Designing memorable brand identities, user interfaces, and visual experiences that connect with your audience.",
  },
  {
    icon: MdDesignServices,
    color: "bg-fuchsia-600",
    ring: "ring-fuchsia-600/20",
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

// Small reusable section heading so all sections share one rhythm.
function SectionHeading({ darkMode, eyebrow, title, subtitle, action }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
      <div>
        <p className={`text-xs font-semibold tracking-[0.16em] uppercase mb-2 ${darkMode ? "text-indigo-400" : "text-indigo-600"}`}>
          {eyebrow}
        </p>
        <h2 className={`text-2xl sm:text-3xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>
          {title}
        </h2>
        {subtitle && (
          <p className={`mt-2 max-w-xl text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
            {subtitle}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

function ProjectCard({ darkMode, project, ctaLabel = "View live demo" }) {
  return (
    <div
      className={`group flex flex-col rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 ${darkMode
        ? "bg-gray-800/60 border-gray-700 hover:border-indigo-500/60 hover:shadow-xl hover:shadow-black/30"
        : "bg-white border-gray-100 hover:border-indigo-200 hover:shadow-xl hover:shadow-gray-200/70"
        }`}
    >
      <div className="relative overflow-hidden aspect-video">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className={`text-lg font-bold mb-1.5 ${darkMode ? "text-white" : "text-gray-900"}`}>
          {project.title}
        </h3>
        <p className={`text-sm leading-relaxed mb-5 flex-1 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
          {project.description}
        </p>

        <a
          href={project.viewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors duration-200 ${darkMode
            ? "border-gray-700 text-white hover:bg-indigo-600 hover:border-indigo-600"
            : "border-gray-200 text-gray-800 hover:bg-indigo-600 hover:text-white hover:border-indigo-600"
            }`}
        >
          <span>{ctaLabel}</span>
          <ExternalLink size={15} />
        </a>
      </div>
    </div>
  );
}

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

  const inputClasses = (dm) =>
    `w-full px-4 py-2.5 rounded-xl text-sm border outline-none transition-colors duration-200 disabled:opacity-60 focus:ring-2 ${dm
      ? "bg-gray-900/60 border-gray-700 text-white placeholder-gray-500 focus:border-indigo-500 focus:ring-indigo-500/20"
      : "bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500/20"
    }`;

  return (
    <section id="projects" className="pt-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Featured Services ── */}
        <SectionHeading
          darkMode={darkMode}
          eyebrow="What I do"
          title="Featured Services"
        />

        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {services.map(({ icon, color, ring, title, desc }) => {
            const ServiceIcon = icon;
            return (
              <div
                key={title}
                className={`group p-7 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${darkMode
                  ? "bg-gray-800/60 border-gray-700 hover:border-gray-600 hover:shadow-xl hover:shadow-black/30"
                  : "bg-white border-gray-100 hover:shadow-xl hover:shadow-gray-200/70"
                  }`}
              >
                <div className={`w-12 h-12 ${color} rounded-xl ring-8 ${ring} flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110`}>
                  <ServiceIcon className="text-white" size={22} />
                </div>
                <h3 className={`text-lg font-bold mb-2.5 ${darkMode ? "text-white" : "text-gray-900"}`}>{title}</h3>
                <p className={`text-sm leading-relaxed ${darkMode ? "text-gray-400" : "text-gray-600"}`}>{desc}</p>
              </div>
            )
          })}

        </div>

        {/* ── Real Projects ── */}
        <div className="mb-20">
          <SectionHeading
            darkMode={darkMode}
            eyebrow="Production"
            title="Real Projects"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {realProjects.map((project) => (
              <ProjectCard
                key={project.id}
                darkMode={darkMode}
                project={project}
                ctaLabel="Visit live site"
              />
            ))}
          </div>
        </div>

        {/* ── Web Dev Projects ── */}
        <div className="mb-20">
          <SectionHeading
            darkMode={darkMode}
            eyebrow="Case studies"
            title="Web Development Projects"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {webProjects.map((project) => (
              <ProjectCard
                key={project.id}
                darkMode={darkMode}
                project={project}
                ctaLabel="View live demo"
              />
            ))}
          </div>
        </div>

        {/* ── Graphic Design Artwork ── */}
        <div className="mb-16">
          <SectionHeading
            darkMode={darkMode}
            eyebrow="Portfolio"
            title="Graphic Design Artwork"
            action={
              <button
                onClick={openUploadModal}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm text-white bg-indigo-600 hover:bg-indigo-700 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-600/30 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 self-start sm:self-auto"
              >
                <Upload size={16} />
                Upload image
              </button>
            }
          />

          {/* Loading state — skeleton grid instead of a bare spinner */}
          {loadingPosters ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-2xl animate-pulse ${darkMode ? "bg-gray-800" : "bg-gray-100"}`}
                />
              ))}
            </div>
          ) : uploadedPosters.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {uploadedPosters.map((project) => (
                <div
                  key={project.id}
                  className={`group relative overflow-hidden rounded-2xl border cursor-pointer aspect-square transition-all duration-300 hover:-translate-y-1 ${darkMode
                    ? "bg-gray-800 border-gray-700 hover:shadow-xl hover:shadow-black/30"
                    : "bg-white border-gray-100 hover:shadow-xl hover:shadow-gray-200/70"
                    }`}
                  onClick={() => openModal(project)}
                >
                  <img
                    src={project.image_url}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Caption bar — legible without needing hover */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 pt-10 pb-3.5">
                    <h3 className="text-sm font-bold text-white truncate">{project.title}</h3>
                    <p className="text-xs text-gray-300 truncate">{project.category}</p>
                  </div>

                  <button
                    onClick={(e) => removeUploadedPoster(e, project.id, project.title)}
                    className="absolute top-2.5 right-2.5 z-10 p-1.5 rounded-full bg-black/60 hover:bg-red-600 transition-colors duration-200 opacity-0 group-hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-white/50"
                    title="Remove poster"
                    aria-label={`Remove ${project.title}`}
                  >
                    <X className="text-white" size={14} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div
              onClick={openUploadModal}
              className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed py-20 cursor-pointer transition-colors duration-200 ${darkMode
                ? "border-gray-700 hover:border-indigo-500 text-gray-400"
                : "border-gray-200 hover:border-indigo-400 text-gray-400"
                }`}
            >
              <ImagePlus size={36} className="mb-3 opacity-50" />
              <p className="font-medium text-sm">No artwork yet — click to upload your first poster</p>
            </div>
          )}
        </div>
      </div>

      {/* ── Upload Modal ── */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={closeUploadModal}>
          <div
            className={`relative w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border ${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"
              }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`flex items-center justify-between px-6 py-4 border-b ${darkMode ? "border-gray-700" : "border-gray-200"}`}>
              <h3 className={`text-lg font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>Upload poster</h3>
              <button
                onClick={closeUploadModal}
                disabled={uploading}
                aria-label="Close"
                className="p-1.5 rounded-full hover:bg-gray-500/10 transition-colors disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
              >
                <X size={20} className={darkMode ? "text-gray-300" : "text-gray-600"} />
              </button>
            </div>

            <div className="px-6 py-5 flex flex-col gap-5">
              <div>
                <label className={`block text-sm font-semibold mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                  Poster image <span className="text-red-500">*</span>
                </label>
                <div
                  onClick={() => !uploading && formFileRef.current?.click()}
                  className={`relative w-full aspect-square rounded-xl overflow-hidden border-2 border-dashed cursor-pointer flex items-center justify-center transition-colors duration-200
                    ${formImagePreview ? "border-transparent" : darkMode ? "border-gray-600 hover:border-indigo-500 bg-gray-900/40" : "border-gray-300 hover:border-indigo-400 bg-gray-50"}
                    ${uploading ? "cursor-not-allowed" : ""}`}
                >
                  {formImagePreview ? (
                    <>
                      <img src={formImagePreview} alt="Preview" className="w-full h-full object-cover" />
                      {uploading && (
                        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-3 px-8">
                          <div className="w-full bg-gray-600 rounded-full h-2.5">
                            <div className="bg-indigo-400 h-2.5 rounded-full transition-all duration-200" style={{ width: `${uploadProgress}%` }} />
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
                      <ImagePlus size={34} className={darkMode ? "text-gray-500" : "text-gray-400"} />
                      <p className={`text-sm font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}>Click to select an image</p>
                      <p className={`text-xs ${darkMode ? "text-gray-600" : "text-gray-400"}`}>PNG, JPG, or WEBP</p>
                    </div>
                  )}
                </div>
                <input ref={formFileRef} type="file" accept="image/*" className="hidden" onChange={handleFormImageChange} disabled={uploading} />
              </div>

              <div>
                <label className={`block text-sm font-semibold mb-1.5 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                  Poster name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => { setFormName(e.target.value); setFormError(""); }}
                  placeholder="Enter poster name"
                  disabled={uploading}
                  className={inputClasses(darkMode)}
                />
              </div>

              <div>
                <label className={`block text-sm font-semibold mb-1.5 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                  Category
                </label>
                <input
                  type="text"
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  placeholder="e.g. Brand identity, poster design (optional)"
                  disabled={uploading}
                  className={inputClasses(darkMode)}
                />
              </div>

              {formError && <p className="text-red-500 text-sm font-medium -mt-2">{formError}</p>}
            </div>

            <div className="flex gap-3 px-6 pb-6">
              <button
                onClick={closeUploadModal}
                disabled={uploading}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-colors duration-200 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 ${darkMode ? "border-gray-600 text-gray-300 hover:bg-gray-700" : "border-gray-300 text-gray-600 hover:bg-gray-100"
                  }`}
              >
                Cancel
              </button>
              <button
                onClick={handleFormSubmit}
                disabled={uploading}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white transition-colors duration-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
              >
                {uploading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    {uploadProgress}%
                  </>
                ) : "Upload poster"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── View Modal ── */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={closeModal}>
          <div
            className="relative rounded-2xl overflow-hidden shadow-2xl"
            style={{ width: "min(90vw, 90vh)", height: "min(90vw, 90vh)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              aria-label="Close"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/50 hover:bg-black/80 transition-all focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              <X className="text-white" size={20} />
            </button>
            <img src={selectedImage.image_url} alt={selectedImage.title} className="w-full h-full object-cover" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-5 py-4">
              <h3 className="text-white text-xl font-bold leading-tight">{selectedImage.title}</h3>
              <p className="text-gray-300 text-sm mt-1">{selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}

      {/* ── Confirm Delete Dialog ── */}
      {confirmDialog.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={cancelRemove}>
          <div
            className={`w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden border ${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col items-center px-6 pt-8 pb-5 text-center">
              <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 ${darkMode ? "bg-red-500/15" : "bg-red-50"}`}>
                <Trash2 className="text-red-500" size={24} />
              </div>
              <h3 className={`text-lg font-bold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}>Remove poster</h3>
              <p className={`text-sm leading-relaxed ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                Are you sure you want to remove{" "}
                <span className={`font-semibold ${darkMode ? "text-white" : "text-gray-800"}`}>
                  "{confirmDialog.title}"
                </span>
                ? This can't be undone.
              </p>
            </div>
            <div className={`h-px mx-6 ${darkMode ? "bg-gray-700" : "bg-gray-100"}`} />
            <div className="flex gap-3 px-6 py-4">
              <button
                onClick={cancelRemove}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 ${darkMode ? "border-gray-600 text-gray-300 hover:bg-gray-700" : "border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
              >
                Cancel
              </button>
              <button
                onClick={confirmRemove}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-red-500 hover:bg-red-600 text-white transition-colors duration-200 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-red-500/40"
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