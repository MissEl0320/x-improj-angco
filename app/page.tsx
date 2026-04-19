export default function Home() {
  return (
    <main className="flex flex-col lg:flex-row flex-1 items-center bg-white text-[#0f1419] min-h-[90vh] overflow-x-hidden">
      
      <div className="flex w-full lg:flex-1 justify-center lg:justify-end items-center py-8 sm:py-12 lg:py-0 lg:pr-20 xl:pr-40">
        <svg 
          viewBox="0 0 24 24" 
          className="h-12 w-12 sm:h-16 sm:w-16 lg:h-[320px] lg:w-[320px] xl:h-[380px] xl:w-[380px]" 
          fill="currentColor"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
        </svg>
      </div>

      <div className="flex w-full lg:flex-1 flex-col items-center lg:items-start px-8 lg:px-0 max-w-[600px] lg:max-w-[760px] pb-12">
        
        <h1 className="text-[40px] sm:text-[56px] lg:text-[64px] font-[900] leading-tight tracking-tighter mb-8 lg:mb-12 mt-4 lg:mt-20 text-center lg:text-left">
          Happening now
        </h1>
        
        <h2 className="text-[24px] sm:text-[31px] font-[900] mb-8 text-center lg:text-left">
          Join today.
        </h2>

        <div className="flex flex-col gap-3 w-full max-w-[300px]">
          <button className="flex items-center justify-center gap-2 border border-[#cfd9de] rounded-full py-2 text-sm font-medium hover:bg-[#eff3f4] transition">
            <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" className="w-5 h-5" alt="Google"/>
            Sign up with Google
          </button>
          
          <button className="flex items-center justify-center gap-2 border border-[#cfd9de] rounded-full py-2 text-sm font-bold hover:bg-[#eff3f4] transition">
            <svg viewBox="0 0 384 512" className="w-4 h-4" fill="currentColor"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>
            Sign up with Apple
          </button>

          <div className="flex items-center gap-2 my-1">
            <div className="h-[1px] flex-1 bg-[#eff3f4]"></div>
            <span className="text-[13px] font-normal text-[#0f1419]">or</span>
            <div className="h-[1px] flex-1 bg-[#eff3f4]"></div>
          </div>

          <button className="bg-black text-white rounded-full py-2.5 text-sm font-bold hover:bg-[#eff3f4] transition">
            Create account
          </button>

          <p className="text-[11px] text-[#536471] leading-tight text-center lg:text-left">
            By signing up, you agree to the <span className="text-[#1d9bf0] cursor-pointer hover:underline">Terms of Service</span> and <span className="text-[#1d9bf0] cursor-pointer hover:underline">Privacy Policy</span>, including <span className="text-[#1d9bf0] cursor-pointer hover:underline">Cookie Use</span>.
          </p>

          <div className="mt-14 w-full">
            <h3 className="text-[17px] font-bold mb-4 text-center lg:text-left">Already have an account?</h3>
            <button className="w-full border border-[#cfd9de] text-black rounded-full py-2 text-sm font-bold hover:bg-[#1d9bf01a] transition mb-3">
              Sign in
            </button>
            
            <button className="w-full border border-[#cfd9de] text-black rounded-full py-2 text-sm font-bold hover:bg-[#eff3f4] transition flex items-center justify-center gap-2">
               <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
              Get Grok
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}