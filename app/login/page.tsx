// "use client"

// import { useState, useEffect } from "react"
// import { useRouter } from "next/navigation"
// import { useForm } from "react-hook-form"
// import { zodResolver } from "@hookform/resolvers/zod"
// import { z } from "zod"
// import { Eye, EyeOff } from "lucide-react"
// import { authApi } from "@/services/api"

// const loginSchema = z.object({
//   email: z.string().min(1, "Please enter your email").email("Invalid email address"),
//   password: z.string().min(1, "Please enter your password"),
//   rememberMe: z.boolean().optional(),
// })

// type LoginFormData = z.infer<typeof loginSchema>

// export default function Login() {
//   const [showPassword, setShowPassword] = useState(false)
//   const [loading, setLoading] = useState(false)
//   const [serverError, setServerError] = useState("")
//   const router = useRouter()

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<LoginFormData>({
//     // Always use the zod resolver to keep server and client HTML consistent.
//     resolver: zodResolver(loginSchema),
//     defaultValues: { rememberMe: false },
//   })

//   // Determine dev-mode only on the client after mount to avoid hydration mismatch
//   const [isDev, setIsDev] = useState(false)
//   useEffect(() => {
//     if (typeof window !== 'undefined') {
//       const dev = window.location.hostname.includes('localhost') || window.location.hostname === '127.0.0.1' || window.location.hostname === '::1' || process.env.NEXT_PUBLIC_DEV_LOGIN === 'true'
//       setIsDev(dev)
//     }
//   }, [])

//   const onSubmit = async (data: LoginFormData) => {
//     setServerError("")
//     setLoading(true)
//     try {
//       // Local dev shortcut: accept any credentials and set a dev token
//       if (
//         typeof window !== "undefined" &&
//         (window.location.hostname.includes("localhost") || window.location.hostname === "127.0.0.1" || window.location.hostname === "::1" || process.env.NEXT_PUBLIC_DEV_LOGIN === "true")
//       ) {
//         localStorage.setItem("auth_token", "dev-token")
//         // Use router.push to navigate client-side and avoid timing/hydration races
//         router.push('/dashboard')
//         setLoading(false)
//         return
//       }
//       const response = await authApi.login({
//         email: data.email,
//         password: data.password,
//       })
//       const token = response.data?.token
//       if (token) localStorage.setItem("auth_token", token)
//       router.push("/dashboard")
//     } catch (err: any) {
//       setServerError(err?.response?.data?.message || "Invalid credentials")
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <>
//       <div className="loginpage-root">
//         <div className="login-form_right">
//           <h2>
//             Sign <span>In</span>
//           </h2>
//           <h1 className="desc">
//             <span>Authorized</span> personnel access only. Monitor, audit, and
//             manage Egypt's pharmaceutical supply chain.
//           </h1>

//           <form onSubmit={handleSubmit(onSubmit)}>
//             <div className="input-box">
//               <img src="/Frame 48 (1).png" alt="email icon" style={{ width: "20px", height: "20px" }} />
//               <input type="email" placeholder="Please enter your email" autoComplete="email" {...register("email")} />
//             </div>
//             {errors.email && <p className="field-error">{errors.email.message}</p>}

//             <div className="input-box password-box">
//               <img src="/Frame 48.png" alt="key icon" style={{ width: "20px", height: "20px" }} />
//               <input type={showPassword ? "text" : "password"} placeholder="Please enter your password" autoComplete="current-password" {...register("password")} />
//               <button
//                 type="button"
//                 className="toggle-eye"
//                 onClick={() => setShowPassword(!showPassword)}
//                 aria-label={showPassword ? 'Hide password' : 'Show password'}
//                 style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
//               >
//                 {showPassword ? <Eye /> : <EyeOff />}
//               </button>
//             </div>
//             {errors.password && <p className="field-error">{errors.password.message}</p>}

//             <div className="options">
//               <label className="remember">
//                 <input type="checkbox" {...register("rememberMe")} />
//                 <span>Remember me</span>
//               </label>
//               <button type="button" onClick={() => router.push("/forget-password")} className="forgot" style={{ background: "none", border: "none", padding: 0 }}>
//                 <span>Forgot password?</span>
//               </button>
//             </div>

//             <button type="submit" disabled={loading}>
//               {loading ? 'Signing in...' : 'Sign in'}
//             </button>

//             {serverError && <p className="error-msg">{serverError}</p>}
//             {isDev && (
//               <div style={{ marginTop: 12, textAlign: 'center' }}>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     localStorage.setItem('auth_token', 'dev-token')
//                     router.push('/dashboard')
//                   }}
//                   style={{ background: 'transparent', border: 'none', color: '#224A8A', textDecoration: 'underline', cursor: 'pointer' }}
//                 >

//                 </button>
//               </div>
//             )}
//           </form>
//         </div>

//         <div className="login-form_left">
//           <img src="/image 2 .png" alt="Login Image" />
//         </div>
//       </div>

//       <style jsx global>{`
//         /* Scoped Login CSS (based on LoginPage.css) */
//         html,
//         body,
//         #__next {
//           height: 100%;
//           width: 100%;
//           margin: 0;
//           padding: 0;
//           background: white;
//         }

//         body {
//           background: white;
//         }

//         .loginpage-root .input-box input::-ms-reveal,
//         .loginpage-root .input-box input::-ms-clear {
//           display: none;
//         }

//         .loginpage-root input:-webkit-autofill {
//           -webkit-box-shadow: 0 0 0 1000px #f0f0f0 inset !important;
//           -webkit-text-fill-color: black !important;
//           transition: background-color 5000s ease-in-out 0s;
//         }

//         .loginpage-root {
//           display: flex;
//           flex-wrap: nowrap;
//           min-height: 100vh;
//           width: 100%;
//           max-width: 100%;
//           background: white;
//           margin: 0;
//           padding: 0;
//         }

//         .loginpage-root .login-form_left {
//           flex: 1;
//           height: 100vh;
//           min-height: 100vh;
//           position: relative;
//           margin-left: 0;
//           z-index: 1;
//           background: white;
//         }

//         .loginpage-root .login-form_right {
//           flex: 1;
//           display: flex;
//           flex-direction: column;
//           justify-content: center;
//           padding: 60px 10% 60px 60px;
//           height: 100vh;
//           overflow-y: auto;
//           box-sizing: border-box;
//           z-index: 0;
//           background: white;
//         }

//         .loginpage-root .login-form_left img {
//           width: 100%;
//           height: 100%;
//           object-fit: contain;
//           object-position: right;
//           display: block;
//         }

//         .loginpage-root .login-form_right form {
//           width: 100%;
//           max-width: 520px;
//           margin: 0 auto;
//         }

//         /* avoid generic button rule to prevent interfering with small inline controls */


//         .loginpage-root .login-form_right h2 {
//           font-family: 'SF Pro', sans-serif;
//           font-weight: 700;
//           font-size: 60px;
//           line-height: 72px;
//           text-align: center;
//           color: #224A8A;
//           margin-bottom: 20px;
//         }

//         .loginpage-root .login-form_right h2 span {
//           font-size: 60px;
//           color: #374151;
//         }

//         .loginpage-root .desc {
//           font-family: 'SF Pro', sans-serif;
//           font-weight: 510;
//           font-size: 24px;
//           line-height: 29px;
//           text-align: center;
//           color: #374151;
//           margin-bottom: 20px;
//         }

//         .loginpage-root .desc span {
//           color: #5596FE;
//           font-weight: 700;
//         }

//         .loginpage-root .input-box {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           background: #f0f0f0;
//           padding: 12px 15px;
//           border-radius: 50px;
//           margin-bottom: 15px;
//           transition: 0.3s;
//           position: relative;
//           overflow: hidden;
//         }

//         .loginpage-root .input-box:focus-within {
//           box-shadow: 0 0 8px rgba(34, 74, 138, 0.3);
//         }

//         .loginpage-root .password-box {
//           position: relative;
//         }

//         .loginpage-root .toggle-eye {
//           position: absolute;
//           right: 15px;
//           top: 50%;
//           transform: translateY(-50%);
//           cursor: pointer;
//           color: #888;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           height: 24px;
//           width: 24px;
//           padding: 0;
//         }

//         .loginpage-root .input-box input {
//           border: none;
//           outline: none;
//           background: transparent;
//           width: 100%;
//           color: black;
//           flex: 1;
//         }

//         .loginpage-root .password-box input {
//           width: 100%;
//           padding-right: 40px;
//           color: #000;
//         }

//         .loginpage-root .toggle-eye:hover {
//           color: #224A8A;
//         }

//         .loginpage-root .toggle-eye {
//           width: auto;
//           padding: 0;
//         }

//         .loginpage-root .options {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           font-size: 16px;
//           color: gray;
//           margin-bottom: 15px;
//         }

//         .loginpage-root .remember {
//           display: flex;
//           align-items: center;
//           gap: 6px;
//           cursor: pointer;
//         }

//         .loginpage-root .remember span {
//           font-size: 16px;
//           color: #555;
//           white-space: nowrap;
//         }

//         .loginpage-root .forgot {
//           display: inline-flex;
//           align-items: center;
//           gap: 6px;
//           cursor: pointer;
//           text-decoration: none;
//           color: #224A8A;
//           font-size: 16px;
//           background: transparent;
//           border-radius: 0;
//           box-shadow: none;
//           border: none;
//           width: auto;
//           min-width: 0;
//           padding: 0 4px;
//           margin-left: 24px;
//           max-width: 160px;
//           white-space: nowrap;
//           flex: 0 0 auto;
//         }

//         .loginpage-root .forgot:hover {
//           text-decoration: underline;
//         }

//         .loginpage-root .options {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           font-size: 16px;
//           color: gray;
//           margin-bottom: 15px;
//           gap: 12px;
//         }

//         .loginpage-root .login-form_right > form > button[type=submit] {
//           width: 100%;
//           padding: 16px;
//           border: none;
//           border-radius: 50px;
//           background: linear-gradient(90.03deg, #224A8A 27.42%, #9EBEF1 99.97%);
//           color: white;
//           cursor: pointer;
//           margin-top: 10px;
//           position: relative;
//           z-index: 10;
//           transition: all 0.2s ease;
//           box-shadow: 0px 3px 10px rgba(0, 0, 0, 0.25);
//         }

//         .loginpage-root .login-form_right > form > button[type=submit]:active {
//           transform: scale(0.96);
//         }

//         .loginpage-root .login-form_right > form > button[type=submit]:hover {
//           transform: translateY(-2px);
//         }

//         .loginpage-root .login-form_right > form > button[type=submit]:disabled {
//           opacity: 0.6;
//           cursor: not-allowed;
//         }

//         .loginpage-root .forgot:hover {
//           transform: none;
//         }

//         .loginpage-root .field-error {
//           color: red;
//           font-size: 12px;
//           margin: -10px 0 10px 15px;
//         }

//         .loginpage-root .error-msg {
//           color: red;
//           font-size: 12px;
//           margin-top: 10px;
//           text-align: center;
//         }

//         .loginpage-root .remember input[type="checkbox"]:checked {
//           accent-color: #224A8A;
//         }

//         @media (max-width: 1024px) {
//           .loginpage-root .login-form_right {
//             padding: 40px;
//           }

//           .loginpage-root .login-form_right h2 {
//             font-size: 48px;
//           }

//           .loginpage-root .login-form_right h2 span {
//             font-size: 48px;
//           }

//           .loginpage-root .desc {
//             font-size: 20px;
//           }
//         }

//         @media (max-width: 768px) {
//           .loginpage-root.container {
//             flex-direction: column;
//             height: auto;
//             min-height: 100vh;
//             overflow-y: auto;
//           }

//           .loginpage-root .login-form_left {
//             display: none;
//           }

//           .loginpage-root .login-form_right {
//             flex: none;
//             width: 100%;
//             padding: 40px 25px;
//             height: 100vh;
//             justify-content: center;
//           }

//           .loginpage-root .login-form_right h2 {
//             font-size: 36px;
//           }

//           .loginpage-root .login-form_right h2 span {
//             font-size: 36px;
//           }

//           .loginpage-root .desc {
//             font-size: 16px;
//           }
//         }

//         @media (max-width: 480px) {
//           .loginpage-root .login-form_right {
//             padding: 20px 20px;
//           }

//           .loginpage-root .login-form_right h2 {
//             font-size: 28px;
//           }

//           .loginpage-root .login-form_right h2 span {
//             font-size: 28px;
//           }

//           .loginpage-root .desc {
//             font-size: 13px;
//           }

//           .loginpage-root .input-box {
//             padding: 10px 12px;
//           }

//           .loginpage-root .options {
//             font-size: 13px;
//             flex-wrap: wrap;
//             gap: 8px;
//           }

//           .loginpage-root button {
//             width: 100%;
//             font-size: 14px;
//           }
//         }

//         @media (max-width: 360px) {
//           .loginpage-root .login-form_right h2 {
//             font-size: 26px;
//           }

//           .loginpage-root .login-form_right h2 span {
//             font-size: 26px;
//           }

//           .loginpage-root .desc {
//             font-size: 12px;
//           }

//           .loginpage-root .divider {
//             display: flex;
//             align-items: center;
//             margin: 16px 0;
//             gap: 10px;
//           }

//           .loginpage-root .divider::before,
//           .loginpage-root .divider::after {
//             content: "";
//             flex: 1;
//             height: 1px;
//             background: #ddd;
//           }

//           .loginpage-root .divider span {
//             color: #888;
//             font-size: 14px;
//           }

//           .loginpage-root .google-btn-wrapper {
//             width: 100%;
//             display: flex;
//             justify-content: center;
//           }
//         }
//       `}</style>
//     </>
//   )
// }
"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Eye, EyeOff } from "lucide-react"
import { useAuthStore } from "@/store"

const loginSchema = z.object({
  email: z.string().min(1, "Please enter your email").email("Invalid email address"),
  password: z.string().min(1, "Please enter your password"),
  rememberMe: z.boolean().optional(),
})

type LoginFormData = z.infer<typeof loginSchema>

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [mounted, setMounted] = useState(false)
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { rememberMe: false },
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true)
    const success = await useAuthStore.getState().login(data.email, data.password)
    if (success) {
      router.push("/dashboard")
    }
    setLoading(false)
  }

  if (!mounted) return null

  return (
    <>
      <div className="loginpage-root">
        <div className="login-form_right">
          <h2>
            Sign <span>In</span>
          </h2>
          <h1 className="desc">
            <span>Authorized</span> personnel access only. Monitor, audit, and
            manage Egypt's pharmaceutical supply chain.
          </h1>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="input-box">
              <img src="/Frame 48 (1).png" alt="email icon" style={{ width: "20px", height: "20px" }} />
              <input
                type="email"
                placeholder="Please enter your email"
                autoComplete="email"
                {...register("email")}
              />
            </div>
            {errors.email && <p className="field-error">{errors.email.message}</p>}

            <div className="input-box password-box">
              <img src="/Frame 48.png" alt="key icon" style={{ width: "20px", height: "20px" }} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Please enter your password"
                autoComplete="current-password"
                {...register("password")}
              />
              <button
                type="button"
                className="toggle-eye"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                style={{ background: "none", border: "none", padding: 0, cursor: "pointer" }}
              >
                {showPassword ? <Eye /> : <EyeOff />}
              </button>
            </div>
            {errors.password && <p className="field-error">{errors.password.message}</p>}

            <div className="options">
              <label className="remember">
                <input type="checkbox" {...register("rememberMe")} />
                <span>Remember me</span>
              </label>
              <button
                type="button"
                onClick={() => router.push("/forget-password")}
                className="forgot"
                style={{ background: "none", border: "none", padding: 0 }}
              >
                <span>Forgot password?</span>
              </button>
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>

        <div className="login-form_left">
          <img src="/image 2 .png" alt="Login Image" />
        </div>
      </div>

      <style jsx global>{`
        html,
        body,
        #__next {
          height: 100%;
          width: 100%;
          margin: 0;
          padding: 0;
          background: white;
        }

        body {
          background: white;
        }

        .loginpage-root .input-box input::-ms-reveal,
        .loginpage-root .input-box input::-ms-clear {
          display: none;
        }

        .loginpage-root input:-webkit-autofill {
          -webkit-box-shadow: 0 0 0 1000px #f0f0f0 inset !important;
          -webkit-text-fill-color: black !important;
          transition: background-color 5000s ease-in-out 0s;
        }

        .loginpage-root {
          display: flex;
          flex-wrap: nowrap;
          min-height: 100vh;
          width: 100%;
          max-width: 100%;
          background: white;
          margin: 0;
          padding: 0;
        }

        .loginpage-root .login-form_left {
          flex: 1;
          height: 100vh;
          min-height: 100vh;
          position: relative;
          margin-left: 0;
          z-index: 1;
          background: white;
        }

        .loginpage-root .login-form_right {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 60px 10% 60px 60px;
          height: 100vh;
          overflow-y: auto;
          box-sizing: border-box;
          z-index: 0;
          background: white;
        }

        .loginpage-root .login-form_left img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: right;
          display: block;
        }

        .loginpage-root .login-form_right form {
          width: 100%;
          max-width: 520px;
          margin: 0 auto;
        }

        .loginpage-root .login-form_right h2 {
          font-family: 'SF Pro', sans-serif;
          font-weight: 700;
          font-size: 60px;
          line-height: 72px;
          text-align: center;
          color: #224A8A;
          margin-bottom: 20px;
        }

        .loginpage-root .login-form_right h2 span {
          font-size: 60px;
          color: #374151;
        }

        .loginpage-root .desc {
          font-family: 'SF Pro', sans-serif;
          font-weight: 510;
          font-size: 24px;
          line-height: 29px;
          text-align: center;
          color: #374151;
          margin-bottom: 20px;
        }

        .loginpage-root .desc span {
          color: #5596FE;
          font-weight: 700;
        }

        .loginpage-root .input-box {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #f0f0f0;
          padding: 12px 15px;
          border-radius: 50px;
          margin-bottom: 15px;
          transition: 0.3s;
          position: relative;
          overflow: hidden;
        }

        .loginpage-root .input-box:focus-within {
          box-shadow: 0 0 8px rgba(34, 74, 138, 0.3);
        }

        .loginpage-root .password-box {
          position: relative;
        }

        .loginpage-root .toggle-eye {
          position: absolute;
          right: 15px;
          top: 50%;
          transform: translateY(-50%);
          cursor: pointer;
          color: #888;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 24px;
          width: 24px;
          padding: 0;
        }

        .loginpage-root .input-box input {
          border: none;
          outline: none;
          background: transparent;
          width: 100%;
          color: black;
          flex: 1;
        }

        .loginpage-root .password-box input {
          width: 100%;
          padding-right: 40px;
          color: #000;
        }

        .loginpage-root .toggle-eye:hover {
          color: #224A8A;
        }

        .loginpage-root .toggle-eye {
          width: auto;
          padding: 0;
        }

        .loginpage-root .options {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 16px;
          color: gray;
          margin-bottom: 15px;
          gap: 12px;
        }

        .loginpage-root .remember {
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
        }

        .loginpage-root .remember span {
          font-size: 16px;
          color: #555;
          white-space: nowrap;
        }

        .loginpage-root .forgot {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          text-decoration: none;
          color: #224A8A;
          font-size: 16px;
          background: transparent;
          border-radius: 0;
          box-shadow: none;
          border: none;
          width: auto;
          min-width: 0;
          padding: 0 4px;
          margin-left: 24px;
          max-width: 160px;
          white-space: nowrap;
          flex: 0 0 auto;
        }

        .loginpage-root .forgot:hover {
          text-decoration: underline;
          transform: none;
        }

        .loginpage-root .login-form_right > form > button[type=submit] {
          width: 100%;
          padding: 16px;
          border: none;
          border-radius: 50px;
          background: linear-gradient(90.03deg, #224A8A 27.42%, #9EBEF1 99.97%);
          color: white;
          cursor: pointer;
          margin-top: 10px;
          position: relative;
          z-index: 10;
          transition: all 0.2s ease;
          box-shadow: 0px 3px 10px rgba(0, 0, 0, 0.25);
        }

        .loginpage-root .login-form_right > form > button[type=submit]:active {
          transform: scale(0.96);
        }

        .loginpage-root .login-form_right > form > button[type=submit]:hover {
          transform: translateY(-2px);
        }

        .loginpage-root .login-form_right > form > button[type=submit]:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .loginpage-root .field-error {
          color: red;
          font-size: 12px;
          margin: -10px 0 10px 15px;
        }

        .loginpage-root .error-msg {
          color: red;
          font-size: 12px;
          margin-top: 10px;
          text-align: center;
        }

        .loginpage-root .remember input[type="checkbox"]:checked {
          accent-color: #224A8A;
        }

        @media (max-width: 1024px) {
          .loginpage-root .login-form_right {
            padding: 40px;
          }
          .loginpage-root .login-form_right h2 {
            font-size: 48px;
          }
          .loginpage-root .login-form_right h2 span {
            font-size: 48px;
          }
          .loginpage-root .desc {
            font-size: 20px;
          }
        }

        @media (max-width: 768px) {
          .loginpage-root {
            flex-direction: column;
            height: auto;
            min-height: 100vh;
            overflow-y: auto;
          }
          .loginpage-root .login-form_left {
            display: none;
          }
          .loginpage-root .login-form_right {
            flex: none;
            width: 100%;
            padding: 40px 25px;
            height: 100vh;
            justify-content: center;
          }
          .loginpage-root .login-form_right h2 {
            font-size: 36px;
          }
          .loginpage-root .login-form_right h2 span {
            font-size: 36px;
          }
          .loginpage-root .desc {
            font-size: 16px;
          }
        }

        @media (max-width: 480px) {
          .loginpage-root .login-form_right {
            padding: 20px 20px;
          }
          .loginpage-root .login-form_right h2 {
            font-size: 28px;
          }
          .loginpage-root .login-form_right h2 span {
            font-size: 28px;
          }
          .loginpage-root .desc {
            font-size: 13px;
          }
          .loginpage-root .input-box {
            padding: 10px 12px;
          }
          .loginpage-root .options {
            font-size: 13px;
            flex-wrap: wrap;
            gap: 8px;
          }
        }

        @media (max-width: 360px) {
          .loginpage-root .login-form_right h2 {
            font-size: 26px;
          }
          .loginpage-root .login-form_right h2 span {
            font-size: 26px;
          }
          .loginpage-root .desc {
            font-size: 12px;
          }
        }
      `}</style>
    </>
  )
}