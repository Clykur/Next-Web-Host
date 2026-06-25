export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t-2 border-border pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-2">
            <div className="text-4xl font-black tracking-widest text-primary mb-6">CLYKUR</div>
            <p className="text-secondary max-w-sm mb-8">
              Precision engineering and heavy-duty manufacturing solutions for the world's most demanding industries.
            </p>
            <div className="flex gap-4">
              <div className="w-12 h-12 border-2 border-border flex items-center justify-center hover:border-accent hover:text-accent cursor-pointer transition-colors">
                in
              </div>
              <div className="w-12 h-12 border-2 border-border flex items-center justify-center hover:border-accent hover:text-accent cursor-pointer transition-colors">
                X
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold tracking-widest uppercase mb-6 text-[#FACC15]">Company</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="text-secondary hover:text-primary transition-colors font-medium">About Us</a></li>
              <li><a href="#projects" className="text-secondary hover:text-primary transition-colors font-medium">Projects</a></li>
              <li><a href="#" className="text-secondary hover:text-primary transition-colors font-medium">Careers</a></li>
              <li><a href="#contact" className="text-secondary hover:text-primary transition-colors font-medium">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold tracking-widest uppercase mb-6 text-[#FACC15]">Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-secondary hover:text-primary transition-colors font-medium">Precision Mfg</a></li>
              <li><a href="#" className="text-secondary hover:text-primary transition-colors font-medium">Automation</a></li>
              <li><a href="#" className="text-secondary hover:text-primary transition-colors font-medium">Rapid Prototyping</a></li>
              <li><a href="#" className="text-secondary hover:text-primary transition-colors font-medium">Supply Chain</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold tracking-widest uppercase mb-6 text-[#FACC15]">Newsletter</h4>
            <p className="text-secondary mb-4 text-sm">Industrial insights to your inbox.</p>
            <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="bg-transparent border-2 border-border p-3 text-white outline-none focus:border-accent uppercase text-sm"
              />
              <button 
                type="submit" 
                className="bg-primary text-black font-bold uppercase p-3 hover:bg-accent hover:text-white transition-colors border-2 border-primary hover:border-accent"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t-2 border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-secondary text-sm font-medium">
            &copy; {new Date().getFullYear()} CLYKUR MANUFACTURING. ALL RIGHTS RESERVED.
          </div>
          <div className="flex gap-6 text-sm font-medium text-secondary">
            <a href="#" className="hover:text-primary">PRIVACY POLICY</a>
            <a href="#" className="hover:text-primary">TERMS OF SERVICE</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
