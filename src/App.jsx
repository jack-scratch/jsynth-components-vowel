import "./main.css";

import Vowel from "./Vowel"

window.ctx = new window.AudioContext() || window.webkitAudioContext();

function App() {
  return (
		<div id="app" onMouseDown={() => {
			if (window.ctx.state === "suspended") {
				window.ctx.resume();
			}
		}}>
			<Vowel />
		</div>
  );
}

export default App;
