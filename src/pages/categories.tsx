import {graphql, Link} from "gatsby";
import _ from 'lodash';
import styled from '@emotion/styled';

import Footer from '../components/Footer';
import SiteNav from '../components/header/SiteNav';
import Wrapper from '../components/Wrapper';
import IndexLayout from '../layouts';

import {
  inner,
  outer,
  SiteHeader,
  SiteMain,
} from '../styles/shared';
import * as React from "react";
import Helmet from 'react-helmet';
import {NoImage, PostFull, PostFullHeader, PostFullTitle} from "../templates/post";
import {PostFullContent} from "../components/PostContent";
import {css} from "@emotion/core";
import {colors} from '../styles/colors';


const PageTemplate = css`
  .site-main {
    background: #fff;
    padding-bottom: 4vw;
  }
`;

const Category = styled.li`
font-size: 2.3vw;
    text-decoration: none;
    padding-top: 50px;
    padding-bottom: 50px;
    text-align: center;
    padding-left: 10%;
    padding-right: 10%;
    color: ${colors.whitegrey};
    text-shadow: 0px 0px 5px #000000;
`;

const Box = css`
   
   border-radius: 5px;
   box-shadow: rgba(39,44,49,0.06) 8px 14px 38px, rgba(39,44,49,0.03) 1px 3px 8px;
   -webkit-transition: all 0.5s ease;
   transition: all 0.5s ease;
   
   :hover {
       box-shadow: rgba(39,44,49,0.07) 8px 28px 50px, rgba(39,44,49,0.04) 1px 6px 12px;
    transition: all 0.4s ease;
    transform: translate3D(0,-1px,0) scale(1.02);
    }
   `;

const CategoryList = styled.ul`
list-style: none; 
`;

const CategoryDivider = styled.hr`
  margin: 30px 0 30px 0;
    box-shadow: none;
    background: none;
`;

const CategoryTitle = styled.b`
font-size: 3vw;`;

interface CategorieProps {
  data: {
    allTagYaml: {
      edges: {
        node: {
          id: string;
          description: string;
          image?: {
            childImageSharp: {
              fluid: any;
            };
          };
        };
      }[];
    };
  };

}

const CategoriePage: React.FunctionComponent<CategorieProps> = props => {

  return (<IndexLayout>
    <Helmet>
      <title>Foxtrotteur - Categorie</title>
    </Helmet>
    <Wrapper css={PageTemplate}>
      <header css={[outer, SiteHeader]}>
        <div css={inner}>
          <SiteNav/>
        </div>
      </header>
      <main id="site-main" className="site-main" css={[SiteMain, outer]}>
        <article className="post page" css={[PostFull, NoImage]}>
          <PostFullHeader>
            <PostFullTitle>Catégories</PostFullTitle>
          </PostFullHeader>
          <PostFullContent className="post-full-content">
            <CategoryList>
              {props.data.allTagYaml.edges.map(tag => {
                const link = "/tags/" + _.kebabCase(tag.node.id);
                return (<div css={Box} style={{
                  backgroundSize: 'cover',
                  backgroundImage:
                    tag && tag.node.image
                      ? `url('${tag.node.image.childImageSharp.fluid.src}')`
                      : '',
                }}><Link to={link}><Category><CategoryTitle>{tag.node.id}</CategoryTitle>
                  <CategoryDivider/> {tag.node.description}
                </Category></Link></div>)
              })}
            </CategoryList>
          </PostFullContent>
        </article>
      </main>
      <Footer/>
    </Wrapper>
  </IndexLayout>);

};

export default CategoriePage;
export const pageQuery = graphql`
query {
  allTagYaml{
    edges{
      node{
        id
        description
        image {
            childImageSharp {
              fluid(maxWidth: 3720) {
                ...GatsbyImageSharpFluid
              }
            }
          }
      }
    }
  }
}`;