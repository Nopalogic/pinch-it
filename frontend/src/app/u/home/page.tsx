import { Metadata } from "next";

export default function HomePage() {
  return (
    <div className="grid gap-2">
      <h1>Your are logged in.</h1>
    </div>
  );
}

export const metadata: Metadata = {
  title: "Home",
};
