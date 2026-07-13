import PageHero from '../components/common/PageHero'
import SectionHeading from '../components/common/SectionHeading'
import { blogPosts } from '../data/siteData'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Blog() {
  usePageMeta('Blog | Aura Cafe House', 'Coffee tips, cafe stories, recipes, and hospitality insights from Aura Cafe House.')

  return (
    <main>
      <PageHero
        badge="Blog"
        title="Coffee stories, recipes, and modern cafe lifestyle notes."
        text="Editorial-style content designed to make the cafe brand feel alive, premium, and trustworthy."
        image="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80"
      />
      <section className="section">
        <div className="shell">
          <SectionHeading eyebrow="Latest articles" title="Content that supports the brand beyond the menu." text="Use this page to demonstrate editorial polish and lifestyle depth for clients." />
          <div className="blog-grid blog-grid-page">
            {blogPosts.concat(blogPosts).map((post, index) => (
              <article key={`${post.title}-${index}`} className="blog-card">
                <img src={post.image} alt={post.title} loading="lazy" />
                <div className="blog-content">
                  <span>{post.category}</span>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <small>{post.date}</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
