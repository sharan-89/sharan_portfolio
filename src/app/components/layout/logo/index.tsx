import { getImgPath } from "@/utils/image";
import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  disableLink?: boolean;
}

const Logo = ({ disableLink = false }: LogoProps) => {
  const image = (
    <Image
      src={getImgPath("/images/logo/logo.svg")}
      alt="logo"
      width={70}
      height={70}
    />
  );

  if (disableLink) {
    return <>{image}</>;
  }

  return (
    <Link href="/">
      {image}
    </Link>
  );
};

export default Logo;
