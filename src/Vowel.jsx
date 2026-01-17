import Knob from "./ctrl/Knob";
import Label from "./Label";
import React from "react";

class Vowel extends React.Component {
	constructor(props) {
		super(props);

		this.osc = [
			window.ctx.createOscillator(),
			window.ctx.createOscillator()
		];

		this.osc[0].frequency.value = 60.0;
		this.osc[1].frequency.value = this.osc[0].frequency.value - 3;
	}

	render() {
		return <div class="cont">
			<div class="head">
				<h1>Vowels</h1>
			</div>
		</div>;
	}
}

export default Vowel;
