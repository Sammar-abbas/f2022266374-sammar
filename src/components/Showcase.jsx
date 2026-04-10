import React from 'react';
import ShowcaseCard from './ShowcaseCard';

function Showcase() {
  return (
    <section className="showcase">
      <div className="container">
        <ShowcaseCard
          title="DEGANVY, U.K"
          description="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Impedit incidunt nulla a corporis eveniet pariatur maiores, id quis, totam dolore praesentium facere consequatur rem, fuga minus! Rerum, dolorem praesentium. Nemo?"
          imgSrc="/img/showcase-photo3.jpg"
          rowClass="row1"
        />
        <ShowcaseCard
          title="DESERT, EGYPT"
          description="Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maiores, amet ratione, quas laborum porro, explicabo vero ipsum laudantium nesciunt eos illum pariatur obcaecati fugiat asperiores nulla adipisci. Porro, atque itaque."
          imgSrc="/img/showcase-photo1.jpg"
          rowClass="row2"
        />
      </div>
    </section>
  );
}

export default Showcase;
