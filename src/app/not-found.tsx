import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap lost">
      <h1>This page doesn&rsquo;t exist</h1>
      <p className="lede">The address may have changed. All the projects are on the home page.</p>
      <p className="actions">
        <Link className="button" href="/">
          Go to the home page
        </Link>
      </p>
    </main>
  );
}
