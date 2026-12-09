const path = require('path');

exports.createPages = async ({ graphql, actions, reporter }) => {
  const { createPage } = actions;

  const results = await graphql(`
    {
      allMarkdownRemark {
        edges {
          node {
            frontmatter {
              slug
            }
          }
        }
      }
    }
  `);

  if (results.errors) {
    reporter.panicOnBuild('Error loading blog posts', results.errors);
    return;
  }

  results.data.allMarkdownRemark.edges.forEach(({ node }) => {
    createPage({
      path: `/posts${node.frontmatter.slug}`,
      component: path.resolve('./src/components/postLayout.js'),
      context: {
        slug: node.frontmatter.slug,
      },
    });
  });
};
