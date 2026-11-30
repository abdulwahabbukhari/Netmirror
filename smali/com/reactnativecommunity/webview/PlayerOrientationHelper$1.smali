.class Lcom/reactnativecommunity/webview/PlayerOrientationHelper$1;
.super Landroid/view/OrientationEventListener;
.source "PlayerOrientationHelper.java"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/reactnativecommunity/webview/PlayerOrientationHelper;->enterPlayer(Landroid/app/Activity;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic val$activity:Landroid/app/Activity;


# direct methods
.method constructor <init>(Landroid/content/Context;Landroid/app/Activity;)V
    .locals 0

    iput-object p2, p0, Lcom/reactnativecommunity/webview/PlayerOrientationHelper$1;->val$activity:Landroid/app/Activity;

    invoke-direct {p0, p1}, Landroid/view/OrientationEventListener;-><init>(Landroid/content/Context;)V

    return-void
.end method


# virtual methods
.method public onOrientationChanged(I)V
    .locals 5

    if-ltz p1, :cond_8

    sget-boolean v0, Lcom/reactnativecommunity/webview/PlayerOrientationHelper;->sPlayerActive:Z

    if-nez v0, :cond_0

    goto :goto_2

    :cond_0
    iget-object v0, p0, Lcom/reactnativecommunity/webview/PlayerOrientationHelper$1;->val$activity:Landroid/app/Activity;

    if-nez v0, :cond_1

    return-void

    :cond_1
    :try_start_0
    invoke-virtual {v0}, Landroid/app/Activity;->getContentResolver()Landroid/content/ContentResolver;

    move-result-object v1

    const-string v2, "accelerometer_rotation"

    const/4 v3, 0x0

    invoke-static {v1, v2, v3}, Landroid/provider/Settings$System;->getInt(Landroid/content/ContentResolver;Ljava/lang/String;I)I

    move-result v1

    const/4 v2, 0x1

    if-eq v1, v2, :cond_2

    return-void

    :cond_2
    const/16 v1, 0x14f

    const/16 v3, 0x19

    if-ge p1, v1, :cond_5

    if-gt p1, v3, :cond_3

    goto :goto_0

    :cond_3
    const/16 v1, 0x41

    const/4 v3, 0x2

    if-lt p1, v1, :cond_4

    const/16 v1, 0x73

    if-gt p1, v1, :cond_4

    const/4 v1, 0x2

    goto :goto_1

    :cond_4
    const/16 v1, 0xf5

    if-lt p1, v1, :cond_8

    const/16 v1, 0x127

    if-gt p1, v1, :cond_8

    const/4 v1, 0x2

    goto :goto_1

    :cond_5
    :goto_0
    const/4 v1, 0x1

    :goto_1
    sget v3, Lcom/reactnativecommunity/webview/PlayerOrientationHelper;->sLastSensorZone:I

    if-ne v1, v3, :cond_6

    return-void

    :cond_6
    sput v1, Lcom/reactnativecommunity/webview/PlayerOrientationHelper;->sLastSensorZone:I

    const/4 v3, 0x2

    if-ne v1, v3, :cond_7

    sget-boolean v1, Lcom/reactnativecommunity/webview/PlayerOrientationHelper;->sIsLandscape:Z

    if-nez v1, :cond_8

    sput-boolean v2, Lcom/reactnativecommunity/webview/PlayerOrientationHelper;->sIsLandscape:Z

    const/4 v1, 0x6

    invoke-virtual {v0, v1}, Landroid/app/Activity;->setRequestedOrientation(I)V

    goto :goto_2

    :cond_7
    if-ne v1, v2, :cond_8

    sget-boolean v1, Lcom/reactnativecommunity/webview/PlayerOrientationHelper;->sIsLandscape:Z

    if-eqz v1, :cond_8

    const/4 v1, 0x0

    sput-boolean v1, Lcom/reactnativecommunity/webview/PlayerOrientationHelper;->sIsLandscape:Z

    invoke-virtual {v0, v2}, Landroid/app/Activity;->setRequestedOrientation(I)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    goto :goto_2

    :catchall_0
    move-exception v0

    :cond_8
    :goto_2
    return-void
.end method
