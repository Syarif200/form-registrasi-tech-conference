import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import "./App.css";

function validatePassword(value) {
  if (typeof value !== "string") return false;
  const lengthOk = value.length >= 8;
  const hasNumber = /\d/.test(value);
  const hasSymbol = /[!@#$%^&*]/.test(value);
  return lengthOk && hasNumber && hasSymbol;
}

function App() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  const onSubmit = (data) => {
    console.log("Submitted data:", data);
    setSubmittedName(data.fullName || "");
    setIsSubmitted(true);
  };

  useEffect(() => {
    if (!isSubmitted) return;
    const t = setTimeout(() => setIsSubmitted(false), 3000);
    return () => clearTimeout(t);
  }, [isSubmitted]);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const urlRegex = /^https?:\/\/.+/;

  return (
  <div className="container">
    <h2>Form Registrasi — Tech Conference</h2>

    {isSubmitted && (
      <div className="success-message">
        Registrasi Berhasil, {submittedName}!
      </div>
    )}

    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form-group">
        <label>Nama Lengkap</label>
        <input
          type="text"
          {...register("fullName", { required: "Nama lengkap wajib diisi" })}
          placeholder="Contoh: Budi Santoso"
        />
        <div className="error">{errors.fullName?.message}</div>
      </div>

      <div className="form-group">
        <label>Username</label>
        <input
          type="text"
          {...register("username", {
            required: "Username wajib diisi",
            minLength: { value: 6, message: "Username minimal 6 karakter" },
            maxLength: { value: 20, message: "Username maksimal 20 karakter" },
          })}
          placeholder="6–20 karakter"
        />
        <div className="error">{errors.username?.message}</div>
      </div>

      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          {...register("email", {
            required: "Email wajib diisi",
            pattern: { value: emailRegex, message: "Format email tidak valid" },
          })}
          placeholder="contoh@alamat.com"
        />
        <div className="error">{errors.email?.message}</div>
      </div>

      <div className="form-group">
        <label>Password</label>
        <input
          type="password"
          {...register("password", {
            required: "Password harus 8+ karakter, mengandung angka & simbol",
            validate: (v) =>
              validatePassword(v) ||
              "Password harus 8+ karakter, mengandung angka & simbol",
          })}
          placeholder="Minimal 8 karakter, ada angka & simbol"
        />
        <div className="error">{errors.password?.message}</div>
      </div>

      <div className="form-group">
        <label>Umur</label>
        <input
          type="number"
          {...register("age", {
            required: "Peserta harus berusia antara 18 dan 100 tahun",
            valueAsNumber: true,
            validate: (v) =>
              (v >= 18 && v <= 100) ||
              "Peserta harus berusia antara 18 dan 100 tahun",
          })}
          placeholder="18–100"
        />
        <div className="error">{errors.age?.message}</div>
      </div>

      <div className="form-group">
        <label>Tipe Tiket</label>
        <select
          defaultValue=""
          {...register("ticketType", { required: "Anda harus memilih tipe tiket" })}
        >
          <option value="">-- Pilih Tipe Tiket --</option>
          <option value="General Access">General Access</option>
          <option value="VIP">VIP</option>
          <option value="Student">Student</option>
        </select>
        <div className="error">{errors.ticketType?.message}</div>
      </div>

      <div className="form-group">
        <label>Situs Web Pribadi (opsional)</label>
        <input
          type="url"
          {...register("websiteUrl", {
            pattern: { value: urlRegex, message: "Format URL tidak valid" },
          })}
          placeholder="https://contoh.com (opsional)"
        />
        <div className="error">{errors.websiteUrl?.message}</div>
      </div>

      <div className="form-group">
        <label>
          <input
            type="checkbox"
            {...register("agreeToTerms", {
              required: "Anda harus menyetujui syarat dan ketentuan",
            })}
          />{" "}
          Saya setuju dengan syarat & ketentuan
        </label>
        <div className="error">{errors.agreeToTerms?.message}</div>
      </div>

      <button type="submit">Daftar</button>
    </form>
  </div>
);

}

export default App;
