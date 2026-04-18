import { Route, Switch } from "wouter";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";

import Home from "./pages/index";
import Projects from "./pages/projects";
import About from "./pages/about";
import Contact from "./pages/contact";
import Blog from "./pages/blog";
import BlogPost from "./pages/blog-post";
import BlogEditor from "./pages/blog-editor";

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/projects" component={Projects} />
        <Route path="/about" component={About} />
        <Route path="/contact" component={Contact} />
        <Route path="/blog" component={Blog} />
        <Route path="/blog/new" component={() => <BlogEditor mode="new" />} />
        <Route path="/blog/edit/:id" component={() => <BlogEditor mode="edit" />} />
        <Route path="/blog/:slug" component={BlogPost} />
      </Switch>
      {import.meta.env.DEV && <AgentFeedback />}
      {/* RunableBadge removed */}
    </Provider>
  );
}

export default App;
