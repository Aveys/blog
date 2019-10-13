import {graphql, Link} from "gatsby";

// @ts-ignore
import {VerticalTimeline, VerticalTimelineElement} from 'react-vertical-timeline-component';
// @ts-ignore
import style from '../styles/timeline.css';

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
import {NoImage, PageContext, PostFull, PostFullHeader, PostFullTitle} from "../templates/post";
import {PostFullContent} from "../components/PostContent";
import {css} from "@emotion/core";

import moment from 'moment';

const PageTemplate = css`
  .site-main {
    background: #fff;
    padding-bottom: 4vw;
  }
`;


interface CategorieProps {
  data: {
    allMarkdownRemark: {
      totalCount: number;
      edges: {
        node: PageContext;
      }[];
    };
  };
}


const TimelinePage: React.FunctionComponent<CategorieProps> = props => {

  return (<IndexLayout>
    <Helmet>
      <title>Foxtrotteur - Timeline</title>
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
            <PostFullTitle>Timeline</PostFullTitle>
            <h4>Liste des articles de façon chronologique</h4>
            <hr style={{margin: '2.5em 0 -3em'}}/>
          </PostFullHeader>
          <PostFullContent className="post-full-content">

            <VerticalTimeline css={style}>

              {props.data.allMarkdownRemark.edges.map(tag => {
                return (<VerticalTimelineElement
                  className="vertical-timeline-element--work"
                  date={moment(tag.node.frontmatter.date).format('DD/MM/YYYY')}
                  iconStyle={{background: '#d25d24', color: '#FFF'}}
                  //icon={<WorkIcon/>}
                >
                  <Link to={tag.node.fields.slug}><h3
                    className="vertical-timeline-element-title">{tag.node.frontmatter.title}</h3></Link>
                  <p>
                    {tag.node.excerpt}
                  </p>
                </VerticalTimelineElement>)
              })}
            </VerticalTimeline>
          </PostFullContent>
        </article>
      </main>
      <Footer/>
    </Wrapper>
  </IndexLayout>);

};

export const pageQuery = graphql`
  query {
    allMarkdownRemark(filter: { frontmatter: { draft: { ne: true } } }, sort: { fields: [frontmatter___date], order: ASC }) {
      edges {
        node {
          timeToRead
          frontmatter {
            title
            date
            tags
            image {
              childImageSharp {
                fluid(maxWidth: 3720) {
                  ...GatsbyImageSharpFluid
                }
              }
            }
            author {
              id
              bio
              avatar {
                children {
                  ... on ImageSharp {
                    fixed(quality: 100) {
                      src
                    }
                  }
                }
              }
            }
          }
          excerpt
          fields {
            layout
            slug
          }
        }
      }
    }
  }
`;

export default TimelinePage;
