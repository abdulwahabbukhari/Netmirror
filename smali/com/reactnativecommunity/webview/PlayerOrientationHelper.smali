.class public Lcom/reactnativecommunity/webview/PlayerOrientationHelper;
.super Ljava/lang/Object;
.source "PlayerOrientationHelper.java"


# static fields
.field public static volatile sIsLandscape:Z

.field public static volatile sLastSensorZone:I

.field public static sListener:Landroid/view/OrientationEventListener;

.field public static volatile sPlayerActive:Z


# direct methods
.method static constructor <clinit>()V
    .locals 1

    const/4 v0, 0x0

    sput-boolean v0, Lcom/reactnativecommunity/webview/PlayerOrientationHelper;->sPlayerActive:Z

    sput-boolean v0, Lcom/reactnativecommunity/webview/PlayerOrientationHelper;->sIsLandscape:Z

    sput v0, Lcom/reactnativecommunity/webview/PlayerOrientationHelper;->sLastSensorZone:I

    const/4 v0, 0x0

    sput-object v0, Lcom/reactnativecommunity/webview/PlayerOrientationHelper;->sListener:Landroid/view/OrientationEventListener;

    return-void
.end method

.method public constructor <init>()V
    .locals 0

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public static enterPlayer(Landroid/app/Activity;)V
    .locals 2

    if-nez p0, :cond_0

    return-void

    :cond_0
    const/4 v0, 0x1

    sput-boolean v0, Lcom/reactnativecommunity/webview/PlayerOrientationHelper;->sPlayerActive:Z

    const/4 v1, 0x0

