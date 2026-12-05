import Image from "next/image";
import Rings from "!/bluenara/rings_home.svg";

const Outside = ({ name, date }: { name?: string; date?: string }) => {
  return (
    <div className="w-full flex-col lg:flex justify-between hidden bg-bluenara-background bg-no-repeat h-screen sticky top-0 overflow-hidden">
      <div className="bg-bluenara/10 w-full rounded-b-full absolute -top-[55vh] h-[75vh]" />

      <div className="relative flex flex-col items-center justify-center h-[45vh] gap-4">
        <div className="bg-bluenara flex items-center justify-center size-[140px] rounded-full z-10 shadow-lg">
          <Image src={Rings} alt="Bluenara" width={76} height={80} />
        </div>
        <p className="font-corsiva text-bluenara text-subheading1 z-10">The Wedding Of</p>
      </div>

      <div className="flex flex-col items-center justify-center gap-2 relative z-10">
        <p className="text-bluenara-dark font-playfair text-[46px] leading-tight text-center px-6">
          {name || "Aruna & Bara"}
        </p>
        <p className="text-bluenara flex items-center font-quicksand">
          <span className="size-[8px] mr-2 rounded-full bg-bluenara block" />
          {date || "12.12.2026"}
          <span className="size-[8px] ml-2 rounded-full bg-bluenara block" />
        </p>
      </div>

      <div className="relative flex w-full flex-col h-[35vh]">
        <div className="bg-bluenara/10 w-[70%] xl:w-[50%] absolute h-[50vh] -bottom-[30vh] left-[50%] rounded-t-full -translate-x-1/2" />
        <div className="bg-bluenara/5 w-[85%] xl:w-[65%] absolute h-[50vh] -bottom-[38vh] left-[50%] rounded-t-full -translate-x-1/2" />
      </div>
    </div>
  );
};

export default Outside;