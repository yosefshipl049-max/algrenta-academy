
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, LockKeyhole, LoaderCircle } from "lucide-react";
import { supabase } from "../../lib/supabase";

export default function AdminLoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setLoading(true);
    setErrorMessage("");

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setErrorMessage("البريد الإلكتروني أو كلمة المرور غير صحيحة.");
      setLoading(false);
      return;
    }

    const { data: isAdmin, error: adminError } =
      await supabase.rpc("is_academy_admin");

    if (adminError || isAdmin !== true) {
      await supabase.auth.signOut();

      setErrorMessage("هذا الحساب غير مصرح له بدخول لوحة الإدارة.");
      setLoading(false);
      return;
    }

    navigate("/admin", { replace: true });
  };

  return (
    <main
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-brand-dark px-3 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5"
    >
      <div className="w-full max-w-md bg-brand-gray p-8 sm:p-10">
        <div className="mb-8 flex h-14 w-14 items-center justify-center bg-brand-primary text-brand-gray">
          <LockKeyhole size={26} />
        </div>

        <h1 className="text-3xl font-black text-brand-dark">
          دخول الإدارة
        </h1>

        <p className="mt-3 text-sm leading-7 text-brand-dark/60">
          سجل دخولك باستخدام حساب مدير الأكاديمية.
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-bold text-brand-dark">
              البريد الإلكتروني
            </label>

            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@example.com"
              className="w-full border border-brand-dark/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-primary"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-brand-dark">
              كلمة المرور
            </label>

            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="أدخل كلمة المرور"
              className="w-full border border-brand-dark/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-primary"
            />
          </div>

          {errorMessage && (
            <p
              role="alert"
              className="bg-red-50 p-3 text-sm leading-6 text-red-600"
            >
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 bg-brand-primary px-5 py-4 font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <LoaderCircle size={19} className="animate-spin" />
                جاري تسجيل الدخول...
              </>
            ) : (
              <>
                <LockKeyhole size={19} />
                تسجيل الدخول
              </>
            )}
          </button>
        </form>

        <Link
          to="/"
          className="mt-8 flex items-center gap-2 font-bold text-brand-primary"
        >
          <ArrowRight size={18} />
          العودة للموقع
        </Link>
      </div>
    </main>
  );
}
