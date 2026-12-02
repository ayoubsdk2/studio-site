import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap flex min-h-svh flex-col items-start justify-center">
      <h1 className="display">Out of frame.</h1>
      <p className="lead mt-6">That page does not exist. It may have moved.</p>
      <Link href="/work" className="btn btn-solid mt-10">See the work</Link>
    </div>
  );
}
