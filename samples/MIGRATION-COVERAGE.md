# Existing UI migration coverage

The migration cohort covers the 43 renderable public exports in Anta
`2c24e605`. A supported JSX wrapper or equivalent public element composition
can earn credit. The map lists each export once. Some controls also appear in
other samples. Utility exports such as `createToaster` are outside this map.

| Sample | Primary Anta targets | Interaction to preserve |
| --- | --- | --- |
| [Incident detail](incident-detail/) | Breadcrumbs, Tabs, TabPanel, Title | Follow ancestor links, reveal folded links, and switch peer views at the current URL. |
| [Support queue](support-queue/) | SelectFaceted, Tag | Apply independent criteria and remove a single owner while keeping the date editor usable. |
| [Dispatch booking](dispatch-booking/) | Calendar, InputDate, InputTime, InputAutocomplete, Select, RadioGroup, Input | Submit dates, time, free text, fixed record IDs, and the selected speed. Restore the defaults. |
| [Release approval](release-approval/) | Steps, Banner, Dialog, Button | Revisit an earlier phase, recover from verification failure, and cancel or confirm publication. |
| [Workspace access](workspace-access/) | Avatar, Checkbox, Switch, Icon, Tooltip | Select only eligible people, save a setting independently, and reveal an icon action on hover and focus. |
| [Export jobs](export-jobs/) | Menu, MenuItem, MenuItemCopy, MenuSeparator, MenuGroup, Progress, Loader, Toast, Toaster | Copy a job link, distinguish preparation from transfer, and undo each removal independently. |
| [Trace explorer](trace-explorer/) | Panel, Capture, Slider, Box | Hand wheel input to the page at a trace boundary and preserve inspector notes across a viewport change. |
| [Shift handoff](shift-handoff/) | Card, CardLayout, CardHeader, CardBody, CardFooter, Text, Expander, ButtonCopy | Scroll a report independently, copy the refreshed content with formatting, and keep service actions independent. |
