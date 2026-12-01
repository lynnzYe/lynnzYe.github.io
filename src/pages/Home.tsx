import "./Home.css";
import Brief from "../component/Brief";
import PianoFrame from "../component/PianoFrame";

function Home() {
  return (
    <PianoFrame maxScrollThres={0} id="homeframe" disableSection>
      <Brief />
    </PianoFrame>
  );
}

export default Home;
