import SectionHeading from '../SectionHeading/SectionHeading'
import './About.css'

const FEATURES = [
  {
    icon: '🚀',
    title: 'Scale & Range',
    copy: 'With over 28 active SKUs across cans, PET bottles, and glass, YOW Drinks offers one of the most versatile portfolios in the market. From everyday classics to viral flavours, the brand is built to deliver both consistency and excitement.',
  },
  {
    icon: '🏪',
    title: 'Built for Where It Matters',
    copy: 'Unlike traditional drinks brands that focus on retail first, YOW Drinks has grown through foodservice — becoming a go-to choice in takeaways, restaurants, and large-scale events.',
  },
  {
    icon: '🚩♻️',
    title: 'Growing Fast – and Built to Last',
    copy: 'Supported by strong distribution, consistent supply, and real consumer demand, YOW Drinks continues to scale across multiple European countries while maintaining a strong UK presence.',
  },
]

const QUALITY = [
  {
    icon: '🛡️',
    title: 'Our standards',
    copy: 'Produced to strict food-safety and quality practices; batch testing ensures consistent carbonation and flavor.',
  },
  {
    icon: '🍃',
    title: 'Ingredient sourcing',
    copy: 'Purified water base, natural flavor extracts, flavor-specific recipes developed in-house.',
  },
]

const About = () => {
  return (
    <section className="home-about" id="about">
      <div className="wrap">
        <div className="flavours-heading-card">
          <SectionHeading
            eyebrow="About 'YOW'"
            title="YOW Can."
            sub="The drink that gets served."
            align="left"
          />
        </div>
      </div>

      <div className="wrap about-narrative">
        <div className="about-narrative-col">
          <SectionHeading eyebrow="Our story" title="Our Story" align="left" />
          <p>
            YOW Drinks was built differently. Born in the UK, the brand was
            created to serve a clear gap in the market, a modern soft drinks
            range designed not just for shelves, but for real consumption
            with food. In just 18 months, YOW Drinks has grown from concept
            to a high-volume operation.
          </p>
        </div>

        <div className="about-narrative-col">
          <SectionHeading eyebrow="Who we are" title="Flavour-first, can by can." align="left" />
          <p>
            YOW! Drinks was created around a simple idea: soft drinks
            shouldn&apos;t all taste the same, and the can shouldn&apos;t be an
            afterthought either. Instead of one flavour done well, we set
            out to build a full range — seven distinct personalities in a
            single lineup — so there&apos;s a YOW! for every mood, not just
            one default choice.
          </p>
          <p>
            We&apos;d rather ship seven distinct, confident flavours than a
            dozen near-identical ones, plus a diet option so the same
            commitment to flavour doesn&apos;t disappear the moment sugar
            does. Every can ships the same way: 24×330ml, ready to stock,
            shipped worldwide.
          </p>
        </div>
      </div>

      <div className="wrap about-features">
        {FEATURES.map(f => (
          <div className="about-feature-card" key={f.title}>
            <span className="about-feature-icon">{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.copy}</p>
          </div>
        ))}
      </div>

      <div className="about-tagline">
        <div className="wrap">
          <p>&ldquo;If food is being served, YOW should be on the table.&rdquo;</p>
        </div>
      </div>

      <div className="wrap about-quality">
        <SectionHeading eyebrow="Quality" title="Quality & Manufacturing" align="left" />
        <div className="about-quality-grid">
          {QUALITY.map(q => (
            <div className="about-quality-item" key={q.title}>
              <span className="about-quality-icon">{q.icon}</span>
              <div>
                <h4>{q.title}</h4>
                <p>{q.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
