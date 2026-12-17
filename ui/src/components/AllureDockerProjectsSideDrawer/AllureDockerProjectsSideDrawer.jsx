import React from "react";

import { withStyles } from "../../utility/withStyles";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";

import { Link } from "react-router";
import { withRouter } from "../../utility/withRouter";

const drawerWidth = 260;
const styles = (theme) => ({
  drawer: {
    width: drawerWidth,
    flexShrink: 0,
  },
  drawerPaper: {
    width: drawerWidth,
    borderRight: "none",
    boxShadow: "2px 0 8px rgba(0,0,0,0.08)",
  },
  drawerHeader: {
    display: "flex",
    alignItems: "center",
    padding: theme.spacing(0, 1),
    ...theme.mixins.toolbar,
    justifyContent: "flex-end",
  },
  listItem: {
    borderRadius: 8,
    margin: theme.spacing(0.5, 1),
    width: "auto",
    "&:hover": {
      backgroundColor: theme.palette.action.hover,
    },
  },
});

const allureDockerProjectsSideDrawer = (props) => {
  const { classes } = props;

  const elements = [];
  for (let key in props.projects) {
    elements.push(
      <Link
        to={`/projects/${key}`}
        key={key}
        style={{ color: "inherit", textDecoration: "inherit" }}
      >
        <ListItemButton id={key} onClick={() => props.selectProject(key)} className={classes.listItem}>
          <ListItemText primary={key} />
        </ListItemButton>
      </Link>
    );
  }

  return (
    <Drawer
      className={classes.drawer}
      variant="persistent"
      anchor="left"
      open={props.isSideDrawerOpen}
      classes={{
        paper: classes.drawerPaper,
      }}
    >
      <div className={classes.drawerHeader}>
        <IconButton onClick={props.handleSideDrawerClose}>
          <ChevronLeftIcon />
        </IconButton>
      </div>
      <Divider />
      <List>{elements}</List>
    </Drawer>
  );
};

export default withStyles(styles)(
  withRouter(allureDockerProjectsSideDrawer)
);
