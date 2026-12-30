export function FacebookEmbedSection() {
  return (
    <section id="facebook" className="hidden border-t-[1.5px] border-ink bg-paper2/60 px-5 py-14 sm:px-6 md:block lg:px-8 lg:py-20" aria-labelledby="facebook-heading">
      <div className="mx-auto max-w-6xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-rosewood">
          Follow Along
        </p>
        <h2 id="facebook-heading" className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl">
          Latest from Percussion Writing
        </h2>
        <p className="mx-auto mt-4 max-w-2xl font-serif text-xl italic leading-8 text-steel">
          Guides, writer features, and teacher spotlights from the Percussion Writing Facebook Page.
        </p>
        <div className="mx-auto mt-10 flex max-w-[532px] justify-center border-[1.5px] border-ink bg-tape p-2">
          <iframe
            title="Latest from Percussion Writing on Facebook"
            src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fprofile.php%3Fid%3D61597084950218&tabs=timeline&width=500&height=600&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false"
            width="500"
            height="600"
            style={{ border: 'none', overflow: 'hidden', maxWidth: '100%' }}
            scrolling="no"
            frameBorder="0"
            allowFullScreen
            allow="encrypted-media"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
