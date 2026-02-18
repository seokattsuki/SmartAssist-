import HomeClient from "@/components/HomeClient";
import Image from "next/image";
import { getSession } from "@/lib/getSession";

export default  async function Home() {
  const session = await getSession();
  return (
    <>
    <HomeClient email={session?.user?.email!} />
    </>
  );
}
