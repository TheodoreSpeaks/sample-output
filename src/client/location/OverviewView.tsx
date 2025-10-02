import { Component } from "solid-js";
import { useLocation } from "./LocationContext";
import LocationHeader from "./components/LocationHeader";
import ArticleContent from "./components/ArticleContent";
import VisitedStatus from "./components/VisitedStatus";
import PhotoUpload from "./components/PhotoUpload";

const OverviewView: Component = () => {
  const { store } = useLocation();

  return (
    <div class="space-y-8 max-w-4xl mx-auto">
      {/* Location Header with Image and Name */}
      <LocationHeader />

      {/* Visit Status - Shows stamp if visited */}
      <VisitedStatus />

      {/* Photo Upload - Only shown if not visited yet */}
      <PhotoUpload />

      {/* Historical Article Content */}
      <ArticleContent />
    </div>
  );
};

export default OverviewView;