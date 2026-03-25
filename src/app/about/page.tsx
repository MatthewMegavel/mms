export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">
          About <span className="text-primary">MMS</span>
        </h1>
        
        <div className="bg-card rounded-2xl border border-border p-8 md:p-12 space-y-8 shadow-xl">
          <div className="prose prose-invert prose-lg max-w-none">
            <p className="text-xl text-gray-300 leading-relaxed font-medium">
              Matthew Music Media Solutions was founded with a singular vision: to equip worship musicians across India with professional, authentic, and inspiring sounds.
            </p>
            
            <h2 className="text-2xl font-bold text-white mt-12 mb-4">Our Mission</h2>
            <p className="text-gray-400 leading-relaxed">
              We understand the unique requirements of the Indian church. The blend of traditional Indian instruments with modern worship sounds demands highly specialized styles and tones. That's why we meticulously program every single beat, ensuring it sits perfectly in a live worship mix. Our expansion packs are tailored specifically for Yamaha arranger workstations, giving you studio-quality sounds at your fingertips.
            </p>

            <h2 className="text-2xl font-bold text-white mt-12 mb-4">The Journey</h2>
            <p className="text-gray-400 leading-relaxed">
              What started as a small personal project to improve the keyboard sounds for our local church quickly grew into a nationwide movement. Today, MMS sounds are being played in thousands of churches every Sunday, assisting musicians in leading congregations into powerful times of worship.
            </p>

            <div className="bg-background border border-border rounded-xl p-8 my-12 text-center">
              <h3 className="text-xl font-bold text-primary mb-2">Quality You Can Trust</h3>
              <p className="text-gray-400">
                Every style, tone, and pack goes through rigorous live testing before it's released on our store. We don't just sell sounds; we use them in our own worship services.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
