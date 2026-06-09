import { Icons } from '../../constants/icons'
import './auth.css'
import {COLORS} from '../../constants/colors'

const features = [
  { icon: 'billing', title: 'Fast & Easy Billing', desc: 'Create bills in seconds' },
  { icon: 'inventory', title: 'Inventory Management', desc: 'Track stock in real time' },
  { icon: 'reports', title: 'Detailed Reports', desc: 'Insights to grow your business' },
]

export const AuthLayout = ({ children }) => {
  const BrandIcon = Icons.brand

  return (
    <div className="auth-container">
      {/* LEFT PANEL */}
      <div className="auth-left hidden lg:flex flex-col justify-start p-[4%]">
        {/* Background */}
        <img
          src="../images/AuthLAyout.png"
          alt="POS Cafe"
          className="absolute inset-0 w-full h-full bg-cover"
        />

        {/* Content */}
        <div className="relative z-10 w-full">
          <div className="flex items-center gap-3 mb-[3%]">
            <div className="w-[4rem] h-[4rem] rounded-full flex items-center justify-center"style={{ background: COLORS.primaryLight }} >
              <BrandIcon className="w-7 h-7 text-white" />
            </div>
          </div>

          <h1 className="text-white text-[clamp(2rem,2vw,3rem)] font-extrabold mb-2">
            POS Cafe
          </h1>

          <p className="text-gray-400 text-[clamp(1rem,1.2vw,1.25rem)] mb-5">
            Point of Sale System
          </p>

          <div className="w-[12%] h-1 bg-primary rounded-full mb-[4%]" />

          <h2 className="text-white text-[clamp(1rem,1.2vw,2rem)] font-bold mb-3">
            Smart Billing. Happy Business.
          </h2>

          <p className="text-gray-400 text-xs xl:text-md mb-[6%] leading-relaxed max-w-[85%]">
            All-in-one POS solution to streamline <br></br> your cafe operations.
          </p>

          <div className="space-y-6">
            {features.map((f) => {
              const Icon = Icons[f.icon]

              return (
                <div key={f.title} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-text/60  flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  <div>
                    <p className="text-white font-semibold text-[0.8rem]">
                      {f.title}
                    </p>

                    <p className="text-gray-200 text-[0.8rem]">
                      {f.desc}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="auth-right bg-white">
        {/* Decorative dots */}
        <div className="absolute top-6 right-6 grid grid-cols-4 gap-1.5 opacity-20">
          {Array.from({ length: 16 }).map((_, i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-violet-400"
            />
          ))}
        </div>

        {/* Decorative blob */}
       
        <div className="auth-form-wrapper relative z-10">
          {children}

          <p className="text-xs text-gray-400 text-center mt-4 mb-10">
            © 2024 POS Cafe. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  )
}

export default AuthLayout