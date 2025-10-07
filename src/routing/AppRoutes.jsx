import { useRoutes } from "react-router";
import routes from "./routes";

export default function AppRoutes() {
  const element = useRoutes(routes)
  return element
}