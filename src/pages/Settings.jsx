import { useEffect, useMemo, useRef, useState } from "react";
import useAuth from "../store/AuthProvider";
import {
  Building2,
  Camera,
  CheckCircle2,
  Copy,
  GraduationCap,
  Mail,
  Phone,
  Save,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import fetchFn from "../utils/fetchFn";

const MAX_PROFILE_PHOTO_SIZE = 2 * 1024 * 1024;
const API_BASE_URL = import.meta.env.VITE_BASE_URL;

const Settings = () => {
  const { user: authenticatedUser } = useAuth();
  const [copied, setCopied] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [rawFile, setRawFile] = useState(null);
  const [photoError, setPhotoError] = useState("");
  const [photoSuccess, setPhotoSuccess] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);
  const previewUrlRef = useRef(null);
  // Keeps the screen useful if it is rendered before the auth context refreshes.
  const user = useMemo(() => {
    if (authenticatedUser) return authenticatedUser;

    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return {};
    }
  }, [authenticatedUser]);

  useEffect(() => {
    async function getPhotoUrl() {
      const img = await fetchFn(`/photo?userId=${user.id}`, "GET");
      if (img) {
        setProfilePhoto(img.photoUrl);
      }
    }
    getPhotoUrl();
  }, []);

  // The login response currently uses an uppercase `Institute`; supporting the
  // lowercase form too makes this component resilient to future API cleanup.
  const institute = user.Institute || {};
  const contactInfo = institute.contactInfo || {};
  const displayName = user.name || "Account user";
  const initial = displayName.trim().charAt(0).toUpperCase() || "U";
  const role = user.role
    ? `${user.role.charAt(0).toUpperCase()}${user.role.slice(1)}`
    : "User";

  const handleProfilePhotoChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setPhotoError("Please select an image file.");
      return;
    }

    if (file.size >= MAX_PROFILE_PHOTO_SIZE) {
      setPhotoError("Please choose an image smaller than 2 MB.");
      return;
    }

    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
    }

    const imageUrl = URL.createObjectURL(file);
    previewUrlRef.current = imageUrl;
    setRawFile(file);
    setProfilePhoto(imageUrl);
    setPhotoError("");
    setPhotoSuccess("");
  };

  const handleProfilePhotoSubmit = async () => {
    const currentUserId = user.id;

    if (!rawFile) {
      setPhotoError("Choose an image before saving your profile photo.");
      return;
    }

    if (!currentUserId) {
      setPhotoError("User session missing. Please sign in again.");
      return;
    }

    const formData = new FormData();
    formData.append("profileImage", rawFile);
    formData.append("userId", currentUserId);

    try {
      setIsUploading(true);
      setPhotoError("");
      setPhotoSuccess("");

      const response = await fetch(`${API_BASE_URL}/uploads`, {
        method: "POST",
        credentials: "include",
        body: formData,
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Upload failed. Please try again.");
      }

      const uploadedPhotoUrl = data.photoData?.imgUrl;

      if (uploadedPhotoUrl) {
        if (previewUrlRef.current) {
          URL.revokeObjectURL(previewUrlRef.current);
          previewUrlRef.current = null;
        }
        setProfilePhoto(uploadedPhotoUrl);
      }

      setRawFile(null);
      setPhotoSuccess("Profile photo saved successfully.");
    } catch (error) {
      setPhotoError(error.message || "Upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleCopyUsername = async () => {
    if (!user.username) return;

    try {
      await navigator.clipboard.writeText(user.username);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard access may be unavailable on non-secure local deployments.
      setCopied(false);
    }
  };

  const detailRows = [
    { label: "Full name", value: displayName, icon: UserRound },
    {
      label: "Username",
      value: user.username || "Not available",
      icon: UserRound,
    },
    { label: "Role", value: role, icon: ShieldCheck },
  ];

  return (
    <section className="min-h-full bg-[radial-gradient(circle_at_top_right,_rgba(244,63,94,0.12),_transparent_30%)] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-rose-600">
            Workspace settings
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl">
            Account & institution
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            View the profile and institute information linked to your feedback
            workspace.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(340px,0.95fr)]">
          <article className="panel-card overflow-hidden">
            <div className="bg-gradient-to-br from-rose-950 via-rose-800 to-rose-700 px-5 py-6 text-white sm:px-7 sm:py-8">
              <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 items-center gap-4">
                  <div className="relative h-16 w-16 shrink-0">
                    <div className="flex h-18 w-18 items-center justify-center overflow-hidden rounded-2xl bg-white/15 text-2xl font-extrabold ring-1 ring-white/25">
                      {profilePhoto ? (
                        <img
                          src={profilePhoto}
                          alt={`${displayName}'s profile`}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        initial
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      aria-label="Edit profile photo"
                      title="Edit profile photo"
                      className="absolute -bottom-3 -right-3 flex h-7 w-7 items-center justify-center rounded-full bg-white text-rose-700 shadow-md ring-2 ring-rose-800 transition hover:scale-105 hover:bg-rose-50 focus:outline-none focus:ring-2 focus:ring-white"
                    >
                      <Camera className="h-3.5 w-3.5" />
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={handleProfilePhotoChange}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-rose-100/75">
                      Signed in as
                    </p>
                    <h2 className="mt-1 truncate text-xl font-extrabold sm:text-2xl">
                      {displayName}
                    </h2>
                    <p className="mt-1 text-sm text-rose-100">
                      {user.username || "Username unavailable"}
                    </p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold ring-1 ring-white/20">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Active
                </span>
              </div>
              <p className="mt-4 text-xs text-rose-100/85">
                Select the edit icon to upload an image smaller than 2 MB.
              </p>
              {photoError && (
                <p
                  className="mt-2 text-xs font-semibold text-rose-100"
                  role="alert"
                >
                  {photoError}
                </p>
              )}
              {photoSuccess && (
                <p
                  className="mt-2 text-xs font-semibold text-emerald-100"
                  role="status"
                >
                  {photoSuccess}
                </p>
              )}
            </div>

            <div className="p-5 sm:p-7">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-slate-800">Profile details</h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Your current workspace identity
                  </p>
                </div>
                <span className="rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-700">
                  {role}
                </span>
              </div>

              <dl className="divide-y divide-slate-100 rounded-xl border border-slate-100 bg-slate-50/70 px-4">
                {detailRows.map(({ label, value, icon: Icon }) => (
                  <div key={label} className="flex items-center gap-3 py-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-rose-700 shadow-sm ring-1 ring-slate-100">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        {label}
                      </dt>
                      <dd className="mt-0.5 truncate text-sm font-semibold text-slate-700">
                        {value}
                      </dd>
                    </div>
                    {label === "Username" && user.username && (
                      <button
                        type="button"
                        onClick={handleCopyUsername}
                        aria-label="Copy username"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-white hover:text-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-200"
                      >
                        {copied ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    )}
                  </div>
                ))}
              </dl>
              {copied && (
                <p className="mt-3 text-xs font-medium text-emerald-600">
                  Username copied to clipboard.
                </p>
              )}
              {rawFile && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-100 bg-rose-50 p-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-700">
                      {rawFile.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Ready to upload ·{" "}
                      {(rawFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleProfilePhotoSubmit}
                    disabled={isUploading}
                    className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-rose-700 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-300 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Save className="h-4 w-4" />
                    {isUploading ? "Saving..." : "Save profile photo"}
                  </button>
                </div>
              )}
            </div>
          </article>

          <article className="panel-card p-5 sm:p-7">
            <div className="mb-6 flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-700">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-rose-600">
                  Your institute
                </p>
                <h2 className="mt-1 text-lg font-extrabold text-slate-800">
                  Institution details
                </h2>
              </div>
            </div>

            <div className="rounded-2xl border border-rose-100 bg-gradient-to-br from-rose-50 to-white p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-rose-700 shadow-sm ring-1 ring-rose-100">
                  <Building2 className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    Institute name
                  </p>
                  <h3 className="mt-1 text-base font-extrabold leading-6 text-slate-800">
                    {institute.name || "Institute information unavailable"}
                  </h3>
                  {institute.code && (
                    <span className="mt-3 inline-flex rounded-md bg-rose-100 px-2 py-1 text-[11px] font-extrabold tracking-wide text-rose-700">
                      {institute.code}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-5">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                Admin Contact information
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div className="rounded-xl border border-slate-100 p-4">
                  <Mail className="mb-3 h-4 w-4 text-rose-700" />
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    Email
                  </p>
                  <p className="mt-1 break-words text-sm font-semibold text-slate-700">
                    {contactInfo.email || "Not available"}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  <Phone className="mb-3 h-4 w-4 text-rose-700" />
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    Phone
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-700">
                    {contactInfo.phone || "Not available"}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-start gap-2 rounded-xl bg-slate-50 px-3.5 py-3 text-xs leading-5 text-slate-500">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <p>
                These details are tied to the account used to access this
                workspace.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Settings;
