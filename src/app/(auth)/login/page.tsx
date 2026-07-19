import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default function LoginPage() {

  async function login(formData: FormData) {
    'use server'

    const supabase = await createClient()

    const { error } = await supabase.auth.signInWithPassword({
      email: formData.get('email') as string,
      password: formData.get('password') as string,
    })

    if (error) redirect('/login?error=Invalid credentials')

    redirect('/')
  }


  return (
    <div className="
      h-screen
      overflow-hidden
      flex
      items-center
      justify-center
      bg-gray-50
      px-4
    ">


      <div className="
        w-full
        max-w-sm
        rounded-xl
        border
        border-gray-200
        bg-white
        p-8
        shadow-sm
      ">


        {/* Logo */}
        <div className="mb-6 text-center">

          <h1 className="
            text-2xl
            font-bold
            text-gray-900
          ">
            🥖 Bakery IMS
          </h1>

          <p className="
            mt-1
            text-sm
            text-gray-500
          ">
            Sign in to your account
          </p>

        </div>



        <form
          action={login}
          className="space-y-4"
        >

          <div>

            <label className="
              text-sm
              font-medium
              text-gray-700
            ">
              Email
            </label>


            <input
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className="
                mt-1
                w-full
                rounded-lg
                border
                border-gray-300
                px-3
                py-2
                text-sm
                outline-none
                focus:ring-2
                focus:ring-gray-900
              "
            />

          </div>



          <div>

            <label className="
              text-sm
              font-medium
              text-gray-700
            ">
              Password
            </label>


            <input
              name="password"
              type="password"
              required
              placeholder="••••••••"
              className="
                mt-1
                w-full
                rounded-lg
                border
                border-gray-300
                px-3
                py-2
                text-sm
                outline-none
                focus:ring-2
                focus:ring-gray-900
              "
            />

          </div>



          <button
            type="submit"
            className="
              w-full
              rounded-lg
              bg-gray-900
              py-2
              text-sm
              font-medium
              text-white
              transition
              hover:bg-gray-700
            "
          >
            Sign In
          </button>


        </form>


      </div>


    </div>
  )
}