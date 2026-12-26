import "./PageLoader.css";

export default function PageLoader() {
  return (
    <div className="page-loader" role="status">
      <span aria-hidden="true" />
      Loading page…
    </div>
  );
}
