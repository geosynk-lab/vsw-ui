import type { SvgIconComponent } from "@mui/icons-material";
import AddOutlined from "@mui/icons-material/AddOutlined";
import CalendarTodayOutlined from "@mui/icons-material/CalendarTodayOutlined";
import CenterFocusStrongOutlined from "@mui/icons-material/CenterFocusStrongOutlined";
import ChatBubbleOutlineOutlined from "@mui/icons-material/ChatBubbleOutlineOutlined";
import CheckCircleOutlined from "@mui/icons-material/CheckCircleOutlined";
import CheckOutlined from "@mui/icons-material/CheckOutlined";
import ChevronLeftOutlined from "@mui/icons-material/ChevronLeftOutlined";
import ChevronRightOutlined from "@mui/icons-material/ChevronRightOutlined";
import CloseOutlined from "@mui/icons-material/CloseOutlined";
import CompareOutlined from "@mui/icons-material/CompareOutlined";
import ContentCopyOutlined from "@mui/icons-material/ContentCopyOutlined";
import CropSquareOutlined from "@mui/icons-material/CropSquareOutlined";
import DarkModeOutlined from "@mui/icons-material/DarkModeOutlined";
import DeleteOutlined from "@mui/icons-material/DeleteOutlined";
import EditOutlined from "@mui/icons-material/EditOutlined";
import ErrorOutlineOutlined from "@mui/icons-material/ErrorOutlineOutlined";
import ExpandLessOutlined from "@mui/icons-material/ExpandLessOutlined";
import ExpandMoreOutlined from "@mui/icons-material/ExpandMoreOutlined";
import ExploreOutlined from "@mui/icons-material/ExploreOutlined";
import FileDownloadOutlined from "@mui/icons-material/FileDownloadOutlined";
import FileUploadOutlined from "@mui/icons-material/FileUploadOutlined";
import FilterAltOutlined from "@mui/icons-material/FilterAltOutlined";
import FormatListBulletedOutlined from "@mui/icons-material/FormatListBulletedOutlined";
import GridViewOutlined from "@mui/icons-material/GridViewOutlined";
import InboxOutlined from "@mui/icons-material/InboxOutlined";
import InfoOutlined from "@mui/icons-material/InfoOutlined";
import LayersOutlined from "@mui/icons-material/LayersOutlined";
import LightModeOutlined from "@mui/icons-material/LightModeOutlined";
import Lock from "@mui/icons-material/Lock";
import LockOpenOutlined from "@mui/icons-material/LockOpenOutlined";
import LockOutlined from "@mui/icons-material/LockOutlined";
import LogoutOutlined from "@mui/icons-material/LogoutOutlined";
import MapOutlined from "@mui/icons-material/MapOutlined";
import MenuOutlined from "@mui/icons-material/MenuOutlined";
import MoreVertOutlined from "@mui/icons-material/MoreVertOutlined";
import MyLocationOutlined from "@mui/icons-material/MyLocationOutlined";
import NorthEastOutlined from "@mui/icons-material/NorthEastOutlined";
import OpenInNewOutlined from "@mui/icons-material/OpenInNewOutlined";
import PanToolOutlined from "@mui/icons-material/PanToolOutlined";
import PentagonOutlined from "@mui/icons-material/PentagonOutlined";
import PhotoCameraOutlined from "@mui/icons-material/PhotoCameraOutlined";
import PlaceOutlined from "@mui/icons-material/PlaceOutlined";
import PolylineOutlined from "@mui/icons-material/PolylineOutlined";
import PrintOutlined from "@mui/icons-material/PrintOutlined";
import RadioButtonUncheckedOutlined from "@mui/icons-material/RadioButtonUncheckedOutlined";
import RedoOutlined from "@mui/icons-material/RedoOutlined";
import RefreshOutlined from "@mui/icons-material/RefreshOutlined";
import RemoveOutlined from "@mui/icons-material/RemoveOutlined";
import RestartAltOutlined from "@mui/icons-material/RestartAltOutlined";
import SaveOutlined from "@mui/icons-material/SaveOutlined";
import SearchOutlined from "@mui/icons-material/SearchOutlined";
import SettingsOutlined from "@mui/icons-material/SettingsOutlined";
import ShareOutlined from "@mui/icons-material/ShareOutlined";
import SortOutlined from "@mui/icons-material/SortOutlined";
import TextFieldsOutlined from "@mui/icons-material/TextFieldsOutlined";
import TuneOutlined from "@mui/icons-material/TuneOutlined";
import UndoOutlined from "@mui/icons-material/UndoOutlined";
import VisibilityOffOutlined from "@mui/icons-material/VisibilityOffOutlined";
import VisibilityOutlined from "@mui/icons-material/VisibilityOutlined";
import WarningAmberOutlined from "@mui/icons-material/WarningAmberOutlined";
import {
    Cloud,
    CloudCog,
    Crosshair,
    DraftingCompass,
    Image,
    Infinity as InfinityIcon,
    LandPlot,
    Lasso,
    ListTree,
    Magnet,
    MousePointer2,
    Pencil,
    Ruler,
    Slash,
    Spline,
    SquareDashed,
    Stamp,
    type LucideIcon,
} from "lucide-react";
import * as React from "react";

import { EDIT_ICONS } from "./editIcons";
import { TEXT_ICONS } from "./textIcons";
import { ICON_STROKE } from "../tokens";

type StrokeIcon = (props: { size: number; className?: string; onClick?: React.MouseEventHandler<SVGSVGElement> } & React.SVGAttributes<SVGSVGElement>) => React.ReactElement;

const strokeBar = (height: number): StrokeIcon => ({ size, ...rest }) =>
    React.createElement(
        "svg",
        { width: size, height: size, viewBox: "0 0 16 16", fill: "currentColor", ...rest },
        React.createElement("rect", { x: 2, y: (16 - height) / 2, width: 12, height, rx: height / 2 })
    );

/** Outline icon drawn like the lucide icons (24 grid, same round stroke) for markup tools neither MUI nor lucide has. */
const outline = (...paths: string[]): StrokeIcon => ({ size, ...rest }) =>
    React.createElement(
        "svg",
        { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: ICON_STROKE, strokeLinecap: "round", strokeLinejoin: "round", ...rest },
        ...paths.map(d => React.createElement("path", { key: d, d }))
    );

/** One icon per action, in every app. MUI Outlined first; lucide or custom SVG where MUI has no fitting icon. */
export type IconSource =
    | { kind: "mui"; component: SvgIconComponent }
    | { kind: "lucide"; component: LucideIcon }
    | { kind: "svg"; component: StrokeIcon };

const mui = (component: SvgIconComponent): IconSource => ({ kind: "mui", component });
const lucide = (component: LucideIcon): IconSource => ({ kind: "lucide", component });
const svg = (component: StrokeIcon): IconSource => ({ kind: "svg", component });

export const ICONS = {
    // Actions
    add: mui(AddOutlined),
    remove: mui(RemoveOutlined),
    edit: mui(EditOutlined),
    delete: mui(DeleteOutlined),
    save: mui(SaveOutlined),
    print: mui(PrintOutlined),
    copy: mui(ContentCopyOutlined),
    download: mui(FileDownloadOutlined),
    upload: mui(FileUploadOutlined),
    share: mui(ShareOutlined),
    refresh: mui(RefreshOutlined),
    reset: mui(RestartAltOutlined),
    undo: mui(UndoOutlined),
    redo: mui(RedoOutlined),
    exit: mui(LogoutOutlined),
    openExternal: mui(OpenInNewOutlined),
    // Search and filter
    search: mui(SearchOutlined),
    filter: mui(FilterAltOutlined),
    adjust: mui(TuneOutlined),
    sort: mui(SortOutlined),
    groupBy: lucide(ListTree),
    clear: mui(CloseOutlined),
    close: mui(CloseOutlined),
    // Navigation
    menu: mui(MenuOutlined),
    more: mui(MoreVertOutlined),
    expand: mui(ExpandMoreOutlined),
    collapse: mui(ExpandLessOutlined),
    next: mui(ChevronRightOutlined),
    previous: mui(ChevronLeftOutlined),
    // Status
    check: mui(CheckOutlined),
    success: mui(CheckCircleOutlined),
    info: mui(InfoOutlined),
    warning: mui(WarningAmberOutlined),
    error: mui(ErrorOutlineOutlined),
    // Objects
    settings: mui(SettingsOutlined),
    calendar: mui(CalendarTodayOutlined),
    empty: mui(InboxOutlined),
    show: mui(VisibilityOutlined),
    hide: mui(VisibilityOffOutlined),
    lock: mui(LockOutlined),
    lockFilled: mui(Lock),
    unlock: mui(LockOpenOutlined),
    photo: mui(PhotoCameraOutlined),
    lightMode: mui(LightModeOutlined),
    darkMode: mui(DarkModeOutlined),
    // Map & GIS
    map: mui(MapOutlined),
    layers: mui(LayersOutlined),
    basemap: mui(GridViewOutlined),
    legend: mui(FormatListBulletedOutlined),
    splitView: mui(CompareOutlined),
    zoomTo: mui(CenterFocusStrongOutlined),
    pan: mui(PanToolOutlined),
    gps: mui(MyLocationOutlined),
    compass: mui(ExploreOutlined),
    measure: lucide(Ruler),
    measureArea: lucide(LandPlot),
    measureAngle: lucide(DraftingCompass),
    selectArea: lucide(Lasso),
    selectBox: lucide(SquareDashed),
    // Annotation & Markup
    cursor: lucide(MousePointer2),
    // Freehand drawing is a pencil (Acrobat, Bluebeam Pen); the pen nib means a Bezier pen tool in Adobe apps.
    freehand: lucide(Pencil),
    line: lucide(Slash),
    pin: mui(PlaceOutlined),
    polyline: mui(PolylineOutlined),
    polygon: mui(PentagonOutlined),
    rectangle: mui(CropSquareOutlined),
    circle: mui(RadioButtonUncheckedOutlined),
    cloud: lucide(Cloud),
    revisionCloud: lucide(CloudCog),
    stamp: lucide(Stamp),
    crosshair: lucide(Crosshair),
    image: lucide(Image),
    snap: lucide(Magnet),
    continuous: lucide(InfinityIcon),
    strokeThin: svg(strokeBar(1.5)),
    strokeMed: svg(strokeBar(3)),
    strokeThick: svg(strokeBar(5)),
    drawLine: lucide(Spline),
    arrow: mui(NorthEastOutlined),
    text: mui(TextFieldsOutlined),
    callout: mui(ChatBubbleOutlineOutlined),
    // Text box with a leader line (Bluebeam Callout); `callout` above reads as a comment bubble.
    calloutLeader: svg(outline("M9 4h11v9H9z", "M9 13l-5 6", "M12 7.5h5", "M12 10h3")),
    // Revision cloud with a leader and a text box (Bluebeam Cloud+).
    cloudCallout: svg(outline(
        "M10 5a1.75 1.75 0 0 1 3.5 0a1.75 1.75 0 0 1 3.5 0a1.75 1.75 0 0 1 3.5 0a1.75 1.75 0 0 1 0 3.5a1.75 1.75 0 0 1 0 3.5a1.75 1.75 0 0 1-3.5 0a1.75 1.75 0 0 1-3.5 0a1.75 1.75 0 0 1-3.5 0a1.75 1.75 0 0 1 0-3.5a1.75 1.75 0 0 1 0-3.5Z",
        "M10 13.5 6.5 17",
        "M2 16h5v5H2Z"
    )),
    // Geometry editing, arrangement, people.
    ...EDIT_ICONS,
    ...TEXT_ICONS,
} as const satisfies Record<string, IconSource>;

export type IconName = keyof typeof ICONS;
export const ICON_NAMES = Object.keys(ICONS) as IconName[];
