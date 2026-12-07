const CV_URL = "/Raza_Ur_Rehman_CV.pdf";

const DownloadCv = () => (
  <a href={CV_URL} download className="inline-flex items-center font-mono-ui text-[12px]">
    <span className="bg-spec-green px-3.5 py-3 text-white">↓</span>
    <span className="border border-black/10 bg-white px-4 py-3 text-spec-ink">DOWNLOAD CV</span>
  </a>
);

export default DownloadCv;
