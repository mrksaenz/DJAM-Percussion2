export function FacebookEmbedSection() {
  return (
    <section id="facebook" className="border-t border-black/5 px-6 py-20 lg:px-8 lg:py-28" aria-labelledby="facebook-heading">
      <div className="mx-auto max-w-6xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
          Follow Along
        </p>
        <h2 id="facebook-heading" className="mt-4 text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
          Latest from Percussion Writing
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-steel">
          Writing tips and book excerpts from the Percussion Writing Facebook Page.
        </p>
        <div className="mt-12 flex justify-center">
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
