import useFadeIn from "../hooks/useFadeIn";

export default function Contact() {
  const ref = useFadeIn();
  return (
    <>
      <section ref={ref} className="fade-up">
        <div id="contact">
          <div className="pt-48 pb-8">
            <h2 className="bg-black text-white p-2 w-fit mx-auto">Contact</h2>
            <div className="pt-4 space-y-2">
              <p className="bg-black text-white p-2 w-fit mx-auto">
                Email me:{" "}
                <a
                  href="mailto:alexandrelemieux.creativeworks@gmail.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  alexandrelemieux.creativeworks@gmail.com
                </a>
              </p>
              <p className="bg-black text-white p-2 w-fit mx-auto">
                Follow me on Instagram:{" "}
                <a
                  href="https://www.instagram.com/alxlemieux/"
                  target="_blank"
                  rel="noreferrer"
                >
                  https://www.instagram.com/alxlemieux/
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
