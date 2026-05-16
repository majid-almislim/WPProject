import React from "react";

export default function HighlightCard({ icon: Icon, title, description }) {
	return (
		<article className="highlight-card">
			<div className="icon-wrapper">
				<Icon size={32} />
			</div>
			<h3>{title}</h3>
			<p>{description}</p>
		</article>
	);
}
