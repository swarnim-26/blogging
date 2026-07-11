# TODO - Notifications / Drafts / Write UI

## Step 1
Create store/context (optional if needed) to sync drafts between /drafts and /write.

## Step 2
Implement Notifications UI
- Add components for notification list/items
- Add styles (light + dark)
- Update pages/Notifications.jsx to render mock data with unread/filter logic

## Step 3
Implement Drafts UI
- Add components for drafts list/grid + draft card actions
- Add styles (light + dark)
- Update pages/Drafts.jsx with mock drafts, sorting, and actions (edit/duplicate/delete)

## Step 4
Implement Write UI
- Build editor page (title/topic/body)
- Build live preview card
- Add actions (Save Draft / Publish / Cancel)
- Connect to drafts store if Step 1 is used
- Add styles (light + dark) + responsive layout

## Step 5
Styling polish
- Ensure spacing matches Layout.css
- Add badge/counts/toast feedback styling

## Step 6
Run and verify
- `npm run dev`
- Navigate between /notifications, /drafts, /write and test actions

