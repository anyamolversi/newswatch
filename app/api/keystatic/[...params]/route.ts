import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../keystatic.config";

// Initialise on request so public pages can build without editor credentials.
export async function GET(request: Request) {
  return makeRouteHandler({ config }).GET(request);
}

export async function POST(request: Request) {
  return makeRouteHandler({ config }).POST(request);
}
