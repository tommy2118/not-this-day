import { Application } from "@hotwired/stimulus";

const application = Application.start();
application.debug = false;
window.Stimulus = application;

import ReadingProgressController from "./controllers/reading_progress_controller.js";
application.register("reading-progress", ReadingProgressController);

import AnimateController from "./controllers/animate_controller.js";
application.register("animate", AnimateController);

export { application };
