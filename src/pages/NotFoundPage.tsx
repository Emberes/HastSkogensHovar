import React from "react";
import { Link } from "react-router-dom";

export const NotFoundPage: React.FC = () => (
  <section className="page">
    <h1>Sidan finns inte</h1>
    <p>Adressen är felskriven eller så har sidan flyttats.</p>
    <p>
      <Link to="/">Till startsidan</Link>
    </p>
  </section>
);
