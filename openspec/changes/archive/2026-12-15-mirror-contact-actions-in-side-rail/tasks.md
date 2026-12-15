## 1. Shared Contact Actions

- [x] 1.1 Derive configured contact actions in one reusable ordered representation; verify full and partial profiles produce Call, LinkedIn, YouTube, Map, Email in the correct relative order.
- [x] 1.2 Render Contact Me from the shared actions while preserving its existing appearance, accessible names, destinations, and secure new-tab behavior; verify each rendered action against the current behavior.

## 2. Side Rail

- [x] 2.1 Pass the needed profile data to the side rail and render shared actions with its compact styling; verify all configured actions match Contact Me and remain fixed while scrolling.
- [x] 2.2 Handle profiles without social links or without any contact actions; verify the rail appears for any configured action and is absent when none are configured.

## 3. Verification

- [x] 3.1 Run `npm run build` and resolve any errors introduced by the change.
- [x] 3.2 Check desktop, short desktop, and mobile viewports; verify the rail is usable without overlap on desktop, hidden below 768px, and Contact Me remains usable on mobile.
- [x] 3.3 Verify keyboard focus and accessible names for every rail action, plus matching call, email, social, and embedded map destinations and new-tab behavior in both locations.

## 4. Hover Preview Suppression

- [x] 4.1 Replace contact action links with accessible buttons that navigate on activation; verify call and email protocols and secure social and map new tabs retain their configured destinations in both locations.
- [x] 4.2 Hover over every action in both locations in a desktop browser and verify its browser status preview does not show the destination; verify keyboard focus and Enter/Space activation remain usable.
- [ ] 4.3 Check action activation on supported desktop and mobile browsers, including protocol handlers and new tabs, and run `npm run build` successfully.