import useFadeIn from "../hooks/useFadeIn";

export default function Contact() {
  const ref = useFadeIn();
  return (
    <>
      <section>
        <div id="contact">
          <div className="pt-24 md:pt-48 pb-8 px-4">
            <div ref={ref} className="fade-up">
            <h2 className="bg-black text-white p-2 w-fit mx-auto">Contact</h2>
            <div className="pt-4 space-y-2">
              <p className="bg-black text-white p-2 w-fit max-w-full mx-auto break-words">
                Email me:{" "}
                <a
                  href="mailto:alexandrelemieux.creativeworks@gmail.com"
                  target="_blank"
                  rel="noreferrer"
                  className="break-all"
                >
                  alexandrelemieux.creativeworks@gmail.com
                </a>
              </p>
              <p className="bg-black text-white p-2 w-fit max-w-full mx-auto break-words">
                Follow me on Instagram:{" "}
                <a
                  href="https://www.instagram.com/alxlemieux/"
                  target="_blank"
                  rel="noreferrer"
                  className="break-all"
                >
                  https://www.instagram.com/alxlemieux/
                </a>
              </p>
            </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
