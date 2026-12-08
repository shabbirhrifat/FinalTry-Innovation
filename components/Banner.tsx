import { contactPath } from "@/lib/site";
import Container from "./Container";
import { CardContainer, CardItem } from "./ui/3d-card";
import CustomButton from "./ui/CustomButton";
import BannerPicture from "./BannerPicture";

const Banner = () => {
  return (
    <section className="bg-[url('/assets/background/banner_background.svg')] bg-no-repeat">
      <Container>
        <div className="flex lg:flex-row flex-col-reverse  justify-between  items-center justify-items-center lg:h-[500px]">
          <div className="min-w-0 lg:flex-1">
            <p className="text-primary brightness-[.65] dark:brightness-100 text-xl tracking-wide font-semibold text-center lg:text-start font-barlow">
              YOUR TRUSTED TECHNOLOGY PARTNER
            </p>
            <h1 className="lg:text-5xl md:text-4xl text-4xl max-[375px]:text-3xl lg:text-start text-center text-balance font-semibold tracking-wide my-4">
              <span className="xl:block">Building Smart Software for</span>{" "}
              <span className="text-primary brightness-[.65] dark:brightness-100 font-bold">
                Growing Businesses
              </span>
            </h1>
            <p className="text-primary brightness-[.65] dark:brightness-100 max-[425px]:px-2 text-center lg:text-start text-balance">
              FinalTry Innovations is a software development company in
              Bangladesh specializing in mobile apps, web applications,
              e-commerce platforms, and custom business software.
            </p>
            <div className="px-4">
              <CustomButton
                href={contactPath}
                className="mt-4 w-fit bg-primary mx-auto lg:mx-0"
                textClassName="text-slate-950 group-hover:text-slate-950"
              >
                Discuss Your Project
              </CustomButton>
            </div>
          </div>
          <div>
            <CardContainer
              containerClassName="py-0"
              className="cursor-pointer "
            >
              <CardItem>
                <BannerPicture />
              </CardItem>
            </CardContainer>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Banner;
