import useFadeIn from "../hooks/useFadeIn";

export default function About() {
  const ref = useFadeIn();
  return (
    <>
      <section ref={ref} className="fade-up">
        <div id="about" className="pt-8 pb-8">
          <h2 className="bg-black text-white p-2 w-fit mx-auto">About</h2>

          <div className="pt-12 px-4">
            <p className="bg-black text-white py-4 px-4 w-fit mx-auto">
              I'm a photographer with a passion for urban and travel
              photography, driven by curiosity and the discovery of new
              perspectives.
            </p>

            <br />

            <p className="bg-black text-white py-4 px-4 w-fit mx-auto">
              Much of my photography comes from simply exploring my surroundings
              without a predetermined shot in mind. Whether it's the
              architecture of a city, vibrant street art, neon-lit streets or
              the interplay of light and colour, I'm drawn to the details that
              give each place its own character. <br />
            </p>

            <br />

            <p className="bg-black text-white py-4 px-4 w-fit mx-auto">
              Through my photography, I aim to capture places as I experience
              them, turning spontaneous observations into lasting visual
              memories.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
