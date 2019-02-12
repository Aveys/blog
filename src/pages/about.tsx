import IndexLayout from '../layouts';
import Wrapper from '../components/Wrapper';
import SiteNav from '../components/header/SiteNav';
import { SiteHeader, outer, inner, SiteMain } from '../styles/shared';
import * as React from 'react';
import { css } from '@emotion/core';

import { PostFullHeader, PostFullTitle, NoImage, PostFull } from '../templates/post';
import { PostFullContent } from '../components/PostContent';
import Footer from '../components/Footer';
import Helmet from 'react-helmet';

const PageTemplate = css`
  .site-main {
    background: #fff;
    padding-bottom: 4vw;
  }
`;


const About: React.FunctionComponent = () => (
  <IndexLayout>
    <Helmet>
      <title>Foxtrotteur - A propos</title>
    </Helmet>
    <Wrapper css={PageTemplate}>
      <header css={[outer, SiteHeader]}>
        <div css={inner}>
          <SiteNav />
        </div>
      </header>
      <main id="site-main" className="site-main" css={[SiteMain, outer]}>
        <article className="post page" css={[PostFull, NoImage]}>
          <PostFullHeader>
            <PostFullTitle>A propos</PostFullTitle>
          </PostFullHeader>

          <PostFullContent className="post-full-content">
            <div className="post-content">
              <h2>Qui suis-je ?</h2>
              <p>
                Je m'appelle Arthur et je quitte ma ville de Lyon le 7 Avril 2019 pour partir en PVT au Canada pour 2 ans (au minimum).
                J'ai décidé de passer mes premiers mois sur place à faire un grand voyage à travers le Canada et les USA
                dans une voiture que j'aménagerais en "Camper van".
              </p>
              <h2>Pourquoi Foxtrotteur ?</h2>
              <p>
                J'utilise depuis longtemps le pseudonyme de <i>"Fofox"</i> sur internet. Pseudonyme lié à l'affection que je porte au renard roux. J'ai pendant longtemps cherché un nom de blog
                qui puisse faire le lien avec mon pseudonyme et l'on m'a soufflé Foxtrotteur (jeux de mot entre fox (🦊) et globe-trotteur). Immédiatement adopté !
              </p>
              <h2>Pourquoi un blog ?</h2>
              <p>
                j'ai voulu créer ce blog afin de vous faire partager mon aventure de la préparation du départ à mon retour (si il y en a
                un 😊) sous forme de récit de ma vie au jour le jour, le tout agrémenté de photos et vidéos. Je ne suis aucune un expert en montage
                ou photographie donc ne m'en voulez pas si la qualité laisse à désirer !
              </p>
              <h2> Contact</h2>
              <p>
                Si vous voulez me contacter, vous pouvez m'envoyer un email à <a href={"mailto:contact@foxtrotteur.fr"}> contact@foxtrotteur.fr</a>
              </p>
            </div>
          </PostFullContent>
        </article>
      </main>
      <Footer />
    </Wrapper>
  </IndexLayout>
);

export default About;
