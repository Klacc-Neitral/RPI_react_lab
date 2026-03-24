import { Link } from "react-router-dom";
import { AppRoute } from "../../const";

function PageNotFound(): JSX.Element {
  return (
    <div className="page page--gray page--not-found">
      <main className="page__main page__main--not-found">
        <div className="container">
          <section className="not-found">
            <h1 className="not-found__title">PAGE NOT FOUND</h1>
            <p className="not-found__text">Запрошенная страница не существует.</p>
            <Link to={AppRoute.Main}>Перейдите на главную страницу</Link>
          </section>
        </div>
      </main>
    </div>
  );
}

export { PageNotFound };

