import { BlinkBlur } from "react-loading-indicators";

export default function Loader() {
  return (
    <div className="Loader">

        <BlinkBlur
        color="#6063f0ff"
        size="large"
        text="Caricamento, attendere..."
        textColor=""
        />
    </div>    
  );
}