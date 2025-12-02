import './App.css'
import {ReactTyped} from "react-typed";

function App() {
  return( 
  <div className='bg-black text-white flex flex-col min-h-screen'>
    {/*navbar */}
    <nav className='sticky bg-black top-0 z-10 flex items-center justify-between p-6' >
      {/*Title of website */}
      <h1 className='text-xl font-medium'>
        <span className='text-[9px]' >🗳️</span>base
        <span className='text-gray-400 font-light' >build</span>
      </h1>

      {/*Links on the nav bar */}
      <div className='space-x-4 text-gray-500 text-sm' >
        <a className='hover:text-white transition' href=''>Base.org</a>
        <a className='hover:text-white transition' href=''>Base App</a>
        <a className='hover:text-white transition' href=''>Base Docs</a>

      </div>

    </nav>
    {/*Mobile menu */}
    {/*Hero section */}
    <div className='text-center flex flex-col items-center py-20 px-5 ' >
      <h1 className='text-3xl md:text-5xl mb-4'>
        <ReactTyped
        strings={[
          "Grow your page with us",
          "This is my first react app"
        ]}
        typeSpeed={100}
        loop
        />
        

      </h1>
      <p className='text-gray-400 mb-4 text-md md:2xl max-w-xl ' >Get featured on the Base app, win builder rewards, and unlock insights to grow faster.</p>
      
      <button className='justify-center w-80 h-15 px-28 py-3 rounded-sm font-semibold bg-white text-black hover:text-gray-800'>Sign in</button>
      <p className='text-[13px] text-gray-500 max-w-md mt-4 '>
        By clicking Sign in, I have read and agree to the{" "}
        <span className='underline text-white' >Terms of Service</span>and{" "}
        <span className='underline text-white' >Privacy Policy</span>
        For users in EU/UK, I confirm I have read and understood the{" "}
        <span className='underline text-white' >Privacy Policy.</span>
      </p>

      <img className='max-w-md' src='public/neuron.png'></img>


    </div>
    {/*content 1 */}
    <div className='grid md:grid-cols-2 gap-12 px-8 md:px-20 py-16 m-auto max-w-6xl' >
    <div className='bg-[#1e1e1ebb] p-9 rounded-xl ' >
      <img src='public/rewards.png' ></img>
    </div> 
    <div className='flex flex-col  justify-center' >
      <h1 className='text-2xl font-medium md-4' >
        Get rewarded for what you build
      </h1>
      <p className='text-gray-500 text-xs' >
        Verify your mini app to become eligible for builder rewards.
        <br/>
      Rewards subject to eligibility & official rules. No purchase necessary. Void where prohibited.</p>
    </div> 
    </div>

    {/*content 2 */}
    <div className='grid md:grid-cols-2 gap-12 px-8 md:px-20 py-16 m-auto max-w-6xl' >
    <div className='flex flex-col  justify-center' >
      <h1 className='text-2xl font-medium md-4' >
        Get featured on the Base app
      </h1>
      <p className='text-gray-500 text-xl' >
        Increase your chances of being featured in the Base app, meet users where they are, and kickstart your app's growth.
       </p>
    </div>  
    <div className='bg-[#1e1e1ebb] p-9 rounded-xl ' >
      <img src='public/featured.png' ></img>
    </div> 
    </div>

     {/*content 3 */}
    <div className='grid md:grid-cols-2 gap-12 px-8 md:px-20 py-16 m-auto max-w-6xl' >
    <div className='bg-[#1e1e1ebb] p-9 rounded-xl ' >
      <img src='public/understand.png' ></img>
    </div> 
    <div className='flex flex-col  justify-center' >
      <h1 className='text-2xl font-medium md-4' >
        Make better decisions with data
      </h1>
      <p className='text-gray-500 text-' >
        Get real-time analytics to unlock insights, understand your users, and grow your app..
       </p>
    </div> 
    </div>

    {/*footer */}
    <div className='flex flex-col items-center p-10'>
      <img src='public/base-build-logo.png' className='w-[170px]' />
      <div className='space-x-4 text-gray-500 text-s mt-4'>
        <a href='' >Base Docs</a>
        <a href='' >Privacy Policy</a>
        <a href='' >Cookie Policy</a>
        <a href='' >Terms of Service</a>
      </div>
    </div>

    

    
  </div>
  ); 
}

export default App
