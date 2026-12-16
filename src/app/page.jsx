import Banner from "@/components/Home/Banner";
import TrandyPlants from "@/components/Home/TrandyPlants";
import Container from "@/components/shared/Container";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-88px)]  ">
      <div className="relative ">
        <Container>
          <section className="">
            <Banner />
          </section>
          <section>
            <TrandyPlants />
          </section>
          {/* bg section  */}
          <div className="absolute inset-0 -z-10  border-red-500  ">
            <Image
              src={"/assets/bg-image.png"}
              width={600}
              height={800}
              alt=""
              className="w-full  "
            />
          </div>
        </Container>
      </div>
    </div>
  );
}
