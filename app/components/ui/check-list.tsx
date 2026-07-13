import { List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";

export type CheckListItem = {
  text: string;
  done: boolean;
};

export type CheckListProps = {
  items: CheckListItem[];
};

/** Replaces prototype `.check-list`. Server-safe (no hooks). */
export function CheckList({ items }: CheckListProps) {
  return (
    <List dense disablePadding>
      {items.map((item, index) => (
        <ListItem key={`${item.text}-${index}`} disableGutters sx={{ py: 0.5, alignItems: "flex-start" }}>
          <ListItemIcon sx={{ minWidth: 28, mt: 0.25 }}>
            {item.done ? (
              <CheckIcon fontSize="small" sx={{ color: "success.main" }} />
            ) : (
              <RadioButtonUncheckedIcon fontSize="small" sx={{ color: "text.disabled" }} />
            )}
          </ListItemIcon>
          <ListItemText primary={item.text} />
        </ListItem>
      ))}
    </List>
  );
}

export default CheckList;
