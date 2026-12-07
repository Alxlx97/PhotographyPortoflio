import useFadeIn from "../hooks/useFadeIn";

export default function Home() {
  const ref = useFadeIn();
  return (
    <>
      <section ref={ref} className="fade-up">
        <div id="gallery" className="pt-96 pb-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div className="aspect-square overflow-hidden rounded-lg">
              <img
                src="src/assets/images/2TowersSD.jpg"
                alt="Picture of the Manchester Grand Hyatt"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg">
              <img
                src="src/assets/images/santamonicacolor.jpg"
                alt="Picture of the Santa Monica ferris wheel close-up"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg">
              <img
                src="src/assets/images/ObeyKoreatown.jpg"
                alt="Picture of the Obey building in Los Angeles' Koreatown"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg">
              <img
                src="src/assets/images/palmtress.jpg"
                alt="Picture of Palm trees"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>

            <div className="aspect-square overflow-hidden rounded-lg">
              <img
                src="src/assets/images/santamonica.jpg"
                alt="Picture of the Santa Monica Pier sign"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg">
              <img
                src="src/assets/images/goldenStateBridge.jpg"
                alt="Picture of the Golden State Bridge"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg">
              <img
                src="src/assets/images/VeniceBeachPalmTrees.jpg"
                alt="Picture of a spot in Venice Beach"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg">
              <img
                src="src/assets/images/CHTowerCool.jpg"
                alt=" Picture of buildings near the Bell Center in Montreal"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>

            <div className="aspect-square overflow-hidden rounded-lg">
              <img
                src="src/assets/images/NewYork.jpg"
                alt="Picture of a view in New York City"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg">
              <img
                src="src/assets/images/Pierside.jpg"
                alt="Picture of the Pierside building in Santa Monica"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg">
              <img
                src="src/assets/images/SantaMonicaWheelBlueNight.jpg"
                alt="Picture of Santa Monica Pier at night"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg">
              <img
                src="src/assets/images/ShoheiOhtaniLittleTokyo.jpg"
                alt="Picture of the Miyako hotel in Los Angeles"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>

            <div className="aspect-square overflow-hidden rounded-lg">
              <img
                src="src/assets/images/doyouknowwhoyouare.jpg"
                alt="Picture of the Do you know who you are? sign"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg">
              <img
                src="src/assets/images/LAChinatownStreets.jpg"
                alt="Picture of the streets of Los Angeles's Chinatown"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg">
              <img
                src="src/assets/images/BellCenterWall.jpg"
                alt="Picture of the wall art of the Bell Center in Montreal"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg">
              <img
                src="src/assets/images/LAmetro.jpg"
                alt="Close-up picture of en entrance of an Los Angeles metro station"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
