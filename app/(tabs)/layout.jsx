import { BottomTabBar } from "../../shared/layout/BottomTabBar";

export default function TabsLayout({ children }) {
  return (
    <div id="bestview" className="flex-1 flex flex-col w-full pb-16 md:pb-0">
      {children}
      <BottomTabBar />
    </div>
  );
}
