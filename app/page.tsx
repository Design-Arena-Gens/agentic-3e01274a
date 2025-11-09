'use client'

import { useState } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [prompt, setPrompt] = useState('')
  const [style, setStyle] = useState('realistic')
  const [generatedImage, setGeneratedImage] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const styles_list = [
    { id: 'realistic', name: 'Realistic' },
    { id: 'anime', name: 'Anime' },
    { id: 'digital-art', name: 'Digital Art' },
    { id: 'oil-painting', name: 'Oil Painting' },
    { id: 'watercolor', name: 'Watercolor' },
    { id: 'cyberpunk', name: 'Cyberpunk' },
    { id: '3d-render', name: '3D Render' },
    { id: 'fantasy', name: 'Fantasy' },
  ]

  const examplePrompts = [
    'A majestic lion in a mystical forest with glowing mushrooms',
    'Futuristic cityscape at sunset with flying cars',
    'A serene Japanese garden in cherry blossom season',
    'Portrait of an astronaut exploring an alien planet',
  ]

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)
    // Simulate image generation
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Use a placeholder image service
    setGeneratedImage(`https://picsum.photos/seed/${Date.now()}/512/512`)
    setIsGenerating(false)
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>✨</span>
          <h1>Artistly</h1>
        </div>
        <nav className={styles.nav}>
          <a href="#features">Features</a>
          <a href="#gallery">Gallery</a>
          <a href="#pricing">Pricing</a>
          <button className={styles.signInBtn}>Sign In</button>
        </nav>
      </header>

      <main className={styles.main}>
        <section className={styles.hero}>
          <h2 className={styles.heroTitle}>
            Transform Your <span className={styles.gradient}>Imagination</span> into Stunning Art
          </h2>
          <p className={styles.heroSubtitle}>
            Create breathtaking artwork in seconds with the power of AI. No artistic skills required.
          </p>
        </section>

        <section className={styles.generator}>
          <div className={styles.generatorCard}>
            <div className={styles.inputSection}>
              <h3>Describe Your Vision</h3>
              <textarea
                className={styles.promptInput}
                placeholder="A beautiful sunset over mountains with a lake reflection..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={4}
              />

              <div className={styles.examplePrompts}>
                <p>Try these:</p>
                <div className={styles.promptChips}>
                  {examplePrompts.map((example, idx) => (
                    <button
                      key={idx}
                      className={styles.promptChip}
                      onClick={() => setPrompt(example)}
                    >
                      {example}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.styleSelector}>
                <h4>Choose Art Style</h4>
                <div className={styles.styleGrid}>
                  {styles_list.map((s) => (
                    <button
                      key={s.id}
                      className={`${styles.styleBtn} ${style === s.id ? styles.styleActive : ''}`}
                      onClick={() => setStyle(s.id)}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
              </div>

              <button
                className={styles.generateBtn}
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
              >
                {isGenerating ? (
                  <>
                    <span className={styles.spinner}></span>
                    Generating...
                  </>
                ) : (
                  <>Generate Art</>
                )}
              </button>
            </div>

            <div className={styles.outputSection}>
              <h3>Your Artwork</h3>
              <div className={styles.imageContainer}>
                {generatedImage ? (
                  <img src={generatedImage} alt="Generated artwork" className={styles.generatedImage} />
                ) : (
                  <div className={styles.placeholder}>
                    <div className={styles.placeholderIcon}>🎨</div>
                    <p>Your AI-generated artwork will appear here</p>
                  </div>
                )}
              </div>
              {generatedImage && (
                <div className={styles.imageActions}>
                  <button className={styles.actionBtn}>Download</button>
                  <button className={styles.actionBtn}>Share</button>
                  <button className={styles.actionBtn}>Upscale</button>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className={styles.features} id="features">
          <h2 className={styles.sectionTitle}>Powerful Features</h2>
          <div className={styles.featureGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>⚡</div>
              <h3>Lightning Fast</h3>
              <p>Generate high-quality images in seconds</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🎭</div>
              <h3>Multiple Styles</h3>
              <p>Choose from 20+ artistic styles</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🖼️</div>
              <h3>High Resolution</h3>
              <p>Create images up to 4K quality</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🎯</div>
              <h3>Precise Control</h3>
              <p>Fine-tune every aspect of your art</p>
            </div>
          </div>
        </section>

        <section className={styles.gallery} id="gallery">
          <h2 className={styles.sectionTitle}>Community Creations</h2>
          <div className={styles.galleryGrid}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className={styles.galleryItem}>
                <img src={`https://picsum.photos/seed/${i}/400/400`} alt={`Gallery ${i}`} />
              </div>
            ))}
          </div>
        </section>

        <section className={styles.cta}>
          <h2>Ready to Create Something Amazing?</h2>
          <p>Join thousands of artists and creators using Artistly</p>
          <button className={styles.ctaBtn}>Start Creating Free</button>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <h4>Artistly</h4>
            <p>AI-powered art generation platform</p>
          </div>
          <div className={styles.footerSection}>
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#api">API</a>
          </div>
          <div className={styles.footerSection}>
            <h4>Company</h4>
            <a href="#about">About</a>
            <a href="#blog">Blog</a>
            <a href="#careers">Careers</a>
          </div>
          <div className={styles.footerSection}>
            <h4>Legal</h4>
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>&copy; 2024 Artistly. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
